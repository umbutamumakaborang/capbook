'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Trash2,
  FileText,
  ShoppingCart,
  CheckCircle2,
} from 'lucide-react';
import {
  createTransaction,
  getProducts,
  getTransactions,
} from '@/lib/data-service';
import {
  formatDateTime,
  formatRupiah,
  generateInvoiceNumber,
} from '@/lib/format';
import {
  CustomerType,
  PaymentStatus,
  Product,
  SalesChannel,
  Transaction,
  TransactionItem,
} from '@/types';
import { GradeBadge } from '@/components/GradeBadge';

const CHANNELS: SalesChannel[] = [
  'Offline',
  'WhatsApp',
  'Shopee',
  'TikTok Shop',
  'Tokopedia',
];

export default function PenjualanPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // POS Form State
  const [customerName, setCustomerName] = useState('');
  const [customerType, setCustomerType] = useState<CustomerType>('eceran');
  const [channel, setChannel] = useState<SalesChannel>('Offline');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('LUNAS');
  const [discount, setDiscount] = useState(0);
  const [adminFee, setAdminFee] = useState(0);

  const [selectedProductId, setSelectedProductId] = useState('');
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<TransactionItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    const [p, t] = await Promise.all([getProducts(), getTransactions()]);
    setProducts(p);
    setTransactions(t);
    if (p.length > 0 && !selectedProductId) {
      setSelectedProductId(p[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Recalculate cart prices when customerType changes
  useEffect(() => {
    setCart((prev) =>
      prev.map((item) => {
        const prod = products.find((p) => p.id === item.product_id);
        if (!prod) return item;
        const unitPrice =
          customerType === 'grosir' ? prod.wholesale_price : prod.retail_price;
        return {
          ...item,
          unit_price: unitPrice,
          subtotal: unitPrice * item.qty,
        };
      })
    );
  }, [customerType, products]);

  const addToCart = () => {
    const prod = products.find((p) => p.id === selectedProductId);
    if (!prod || qty <= 0) return;
    if (qty > prod.stock) {
      alert(`Stok tidak mencukupi. Tersisa ${prod.stock} pcs.`);
      return;
    }

    const unitPrice =
      customerType === 'grosir' ? prod.wholesale_price : prod.retail_price;

    setCart((prev) => {
      const existing = prev.find((i) => i.product_id === prod.id);
      if (existing) {
        const newQty = Math.min(prod.stock, existing.qty + qty);
        return prev.map((i) =>
          i.product_id === prod.id
            ? { ...i, qty: newQty, subtotal: newQty * unitPrice }
            : i
        );
      }
      return [
        ...prev,
        {
          product_id: prod.id,
          product_name: `${prod.name} (${prod.color})`,
          grade: prod.grade,
          qty,
          unit_price: unitPrice,
          cost_price: prod.cost_price,
          subtotal: unitPrice * qty,
        },
      ];
    });
    setQty(1);
  };

  const removeFromCart = (productId: string | null) => {
    setCart((prev) => prev.filter((i) => i.product_id !== productId));
  };

  const summary = useMemo(() => {
    const subtotal = cart.reduce((s, i) => s + i.subtotal, 0);
    const totalHpp = cart.reduce((s, i) => s + i.cost_price * i.qty, 0);
    const totalAmount = Math.max(0, subtotal - discount);
    const netProfit = totalAmount - totalHpp - adminFee;
    return { subtotal, totalHpp, totalAmount, netProfit };
  }, [cart, discount, adminFee]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Tambahkan minimal 1 topi ke keranjang.');
      return;
    }
    setSubmitting(true);
    try {
      const newTx = await createTransaction(
        {
          invoice_number: generateInvoiceNumber(),
          customer_name: customerName.trim() || 'Pelanggan Umum',
          customer_type: customerType,
          channel,
          subtotal: summary.subtotal,
          discount,
          admin_fee: adminFee,
          total_amount: summary.totalAmount,
          net_profit: summary.netProfit,
          payment_status: paymentStatus,
        },
        cart
      );
      setCart([]);
      setCustomerName('');
      setDiscount(0);
      setAdminFee(0);
      await loadData();
      router.push(`/penjualan/${newTx.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* POS Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShoppingCart className="w-5 h-5 text-[#3B82B6]" />
            <h2 className="text-base font-semibold text-slate-800">
              Input Transaksi Penjualan Baru
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Nama Pembeli / Toko
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Budi Santoso / Toko Distro Jaya"
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82B6]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Tipe Pembeli (Harga Otomatis)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCustomerType('eceran')}
                  className={`py-2 px-3 text-sm font-medium rounded-lg border transition-colors ${
                    customerType === 'eceran'
                      ? 'bg-[#3B82B6] text-white border-[#3B82B6]'
                      : 'bg-white text-slate-600 border-[#E2E8F0] hover:bg-slate-50'
                  }`}
                >
                  Eceran
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerType('grosir')}
                  className={`py-2 px-3 text-sm font-medium rounded-lg border transition-colors ${
                    customerType === 'grosir'
                      ? 'bg-[#3B82B6] text-white border-[#3B82B6]'
                      : 'bg-white text-slate-600 border-[#E2E8F0] hover:bg-slate-50'
                  }`}
                >
                  Grosir
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Kanal Penjualan
              </label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as SalesChannel)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                {CHANNELS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Status Pembayaran
              </label>
              <select
                value={paymentStatus}
                onChange={(e) =>
                  setPaymentStatus(e.target.value as PaymentStatus)
                }
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value="LUNAS">LUNAS</option>
                <option value="DP">DP (Uang Muka)</option>
              </select>
            </div>
          </div>

          {/* Product Picker */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Pilih Varian Topi
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                    {p.name} ({p.color}) - Grade {p.grade} | Stok: {p.stock} |{' '}
                    {formatRupiah(
                      customerType === 'grosir'
                        ? p.wholesale_price
                        : p.retail_price
                    )}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-24 px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg tabular-nums"
              />
              <button
                type="button"
                onClick={addToCart}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#3B82B6] hover:bg-[#2B6CB0] text-white text-sm font-medium rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Tambah
              </button>
            </div>
          </div>

          {/* Cart Table */}
          <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="py-2.5 px-3">Produk</th>
                  <th className="py-2.5 px-3">Grade</th>
                  <th className="py-2.5 px-3 text-right">Qty</th>
                  <th className="py-2.5 px-3 text-right">Harga</th>
                  <th className="py-2.5 px-3 text-right">Subtotal</th>
                  <th className="py-2.5 px-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cart.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-6 text-center text-slate-400 text-xs"
                    >
                      Keranjang masih kosong. Pilih varian topi di atas.
                    </td>
                  </tr>
                ) : (
                  cart.map((item) => (
                    <tr key={item.product_id}>
                      <td className="py-2.5 px-3 font-medium text-slate-800">
                        {item.product_name}
                      </td>
                      <td className="py-2.5 px-3">
                        <GradeBadge grade={item.grade} />
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {item.qty}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {formatRupiah(item.unit_price)}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-medium">
                        {formatRupiah(item.subtotal)}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product_id)}
                          className="p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary & Checkout */}
        <form
          onSubmit={handleCheckout}
          className="bg-white rounded-xl border border-[#E2E8F0] p-5 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-slate-800 border-b border-slate-100 pb-3">
              Ringkasan Pembayaran
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-medium tabular-nums">
                  {formatRupiah(summary.subtotal)}
                </span>
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">
                  Potongan Diskon (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="w-full px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-1">
                  Biaya Admin Marketplace (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  value={adminFee}
                  onChange={(e) => setAdminFee(Number(e.target.value))}
                  className="w-full px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg tabular-nums"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                <span className="font-semibold text-slate-800">Total Bayar</span>
                <span className="text-xl font-bold text-[#3B82B6] tabular-nums">
                  {formatRupiah(summary.totalAmount)}
                </span>
              </div>

              <div className="flex justify-between text-xs text-slate-500">
                <span>Estimasi Laba Bersih</span>
                <span className="font-semibold text-[#84B844] tabular-nums">
                  {formatRupiah(summary.netProfit)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || cart.length === 0}
            className="w-full py-2.5 px-4 bg-[#84B844] hover:bg-[#74a33a] text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            {submitting ? 'Memproses...' : 'Simpan & Buat Nota'}
          </button>
        </form>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-base font-semibold text-slate-800">
            Riwayat Transaksi Penjualan
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-4">No. Invoice</th>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Pembeli</th>
                <th className="py-3 px-4">Kanal</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Memuat transaksi...
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-medium text-[#3B82B6]">
                      {t.invoice_number}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {formatDateTime(t.created_at)}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">
                        {t.customer_name}
                      </p>
                      <p className="text-xs text-slate-500 capitalize">
                        {t.customer_type}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{t.channel}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          t.payment_status === 'LUNAS'
                            ? 'bg-[#84B844]/15 text-[#5c8529]'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {t.payment_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold tabular-nums text-slate-800">
                      {formatRupiah(t.total_amount)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/penjualan/${t.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#3B82B6] bg-sky-50 hover:bg-sky-100 rounded-lg"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Lihat Nota
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
