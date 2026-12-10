import { Expense, PaymentStatus, Product, Transaction, TransactionItem } from '@/types';
import { isSupabaseConfigured, supabase } from './supabase';

const STORAGE_KEYS = {
  PRODUCTS: 'capbook_products_v1',
  TRANSACTIONS: 'capbook_transactions_v1',
  EXPENSES: 'capbook_expenses_v1',
};

function getLocal<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T[];
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

// ==================== PRODUCTS ====================

export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as Product[];
  }
  return getLocal<Product>(STORAGE_KEYS.PRODUCTS, []);
}

export async function createProduct(
  product: Omit<Product, 'id' | 'created_at'>
): Promise<Product> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();
    if (!error && data) return data as Product;
  }
  const newProduct: Product = {
    ...product,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  const current = getLocal<Product>(STORAGE_KEYS.PRODUCTS, []);
  setLocal(STORAGE_KEYS.PRODUCTS, [newProduct, ...current]);
  return newProduct;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, 'id' | 'created_at'>>
): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (!error && data) return data as Product;
  }
  const current = getLocal<Product>(STORAGE_KEYS.PRODUCTS, []);
  const updated = current.map((p) => (p.id === id ? { ...p, ...updates } : p));
  setLocal(STORAGE_KEYS.PRODUCTS, updated);
  return updated.find((p) => p.id === id) || null;
}

export async function deleteProduct(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) return;
  }
  const current = getLocal<Product>(STORAGE_KEYS.PRODUCTS, []);
  setLocal(
    STORAGE_KEYS.PRODUCTS,
    current.filter((p) => p.id !== id)
  );
}

// ==================== TRANSACTIONS ====================

export async function getTransactions(): Promise<Transaction[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, items:transaction_items(*)')
      .order('created_at', { ascending: false });
    if (!error && data) return data as Transaction[];
  }
  return getLocal<Transaction>(STORAGE_KEYS.TRANSACTIONS, []);
}

export async function getTransactionById(id: string): Promise<Transaction | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, items:transaction_items(*)')
      .eq('id', id)
      .single();
    if (!error && data) return data as Transaction;
  }
  const current = getLocal<Transaction>(STORAGE_KEYS.TRANSACTIONS, []);
  return current.find((t) => t.id === id) || null;
}

export async function createTransaction(
  tx: Omit<Transaction, 'id' | 'created_at'>,
  items: TransactionItem[]
): Promise<Transaction> {
  if (isSupabaseConfigured && supabase) {
    const { data: txData, error: txError } = await supabase
      .from('transactions')
      .insert([
        {
          invoice_number: tx.invoice_number,
          customer_name: tx.customer_name,
          customer_type: tx.customer_type,
          channel: tx.channel,
          subtotal: tx.subtotal,
          discount: tx.discount,
          admin_fee: tx.admin_fee,
          total_amount: tx.total_amount,
          net_profit: tx.net_profit,
          payment_status: tx.payment_status,
        },
      ])
      .select()
      .single();

    if (!txError && txData) {
      const itemsToInsert = items.map((item) => ({
        transaction_id: txData.id,
        product_id: item.product_id,
        product_name: item.product_name,
        grade: item.grade,
        qty: item.qty,
        unit_price: item.unit_price,
        cost_price: item.cost_price,
        subtotal: item.subtotal,
      }));
      await supabase.from('transaction_items').insert(itemsToInsert);

      // Deduct stock in Supabase
      for (const item of items) {
        if (item.product_id) {
          const { data: prod } = await supabase
            .from('products')
            .select('stock')
            .eq('id', item.product_id)
            .single();
          if (prod) {
            await supabase
              .from('products')
              .update({ stock: Math.max(0, prod.stock - item.qty) })
              .eq('id', item.product_id);
          }
        }
      }
      return { ...(txData as Transaction), items };
    }
  }

  // Fallback localStorage
  const newTx: Transaction = {
    ...tx,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    items,
  };
  const currentTx = getLocal<Transaction>(STORAGE_KEYS.TRANSACTIONS, []);
  setLocal(STORAGE_KEYS.TRANSACTIONS, [newTx, ...currentTx]);

  // Deduct stock locally
  const currentProducts = getLocal<Product>(STORAGE_KEYS.PRODUCTS, []);
  const updatedProducts = currentProducts.map((p) => {
    const sold = items.find((i) => i.product_id === p.id);
    if (sold) {
      return { ...p, stock: Math.max(0, p.stock - sold.qty) };
    }
    return p;
  });
  setLocal(STORAGE_KEYS.PRODUCTS, updatedProducts);

  return newTx;
}

export async function updateTransactionStatus(
  id: string,
  payment_status: PaymentStatus
): Promise<Transaction | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('transactions')
      .update({ payment_status })
      .eq('id', id)
      .select('*, items:transaction_items(*)')
      .single();
    if (!error && data) return data as Transaction;
  }
  const current = getLocal<Transaction>(STORAGE_KEYS.TRANSACTIONS, []);
  const updated = current.map((t) => (t.id === id ? { ...t, payment_status } : t));
  setLocal(STORAGE_KEYS.TRANSACTIONS, updated);
  return updated.find((t) => t.id === id) || null;
}

// ==================== EXPENSES ====================

export async function getExpenses(): Promise<Expense[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('expense_date', { ascending: false });
    if (!error && data) return data as Expense[];
  }
  return getLocal<Expense>(STORAGE_KEYS.EXPENSES, []);
}

export async function createExpense(
  expense: Omit<Expense, 'id' | 'created_at'>
): Promise<Expense> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('expenses')
      .insert([expense])
      .select()
      .single();
    if (!error && data) return data as Expense;
  }
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  const current = getLocal<Expense>(STORAGE_KEYS.EXPENSES, []);
  setLocal(STORAGE_KEYS.EXPENSES, [newExpense, ...current]);
  return newExpense;
}

export async function deleteExpense(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (!error) return;
  }
  const current = getLocal<Expense>(STORAGE_KEYS.EXPENSES, []);
  setLocal(
    STORAGE_KEYS.EXPENSES,
    current.filter((e) => e.id !== id)
  );
}
