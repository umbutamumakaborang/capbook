'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Wallet,
  Receipt,
  DollarSign,
  AlertTriangle,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { getExpenses, getProducts, getTransactions } from '@/lib/data-service';
import { formatRupiah } from '@/lib/format';
import { Expense, Grade, Product, Transaction } from '@/types';
import { GradeBadge } from '@/components/GradeBadge';

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const [chartMode, setChartMode] = useState<'harian' | 'bulanan'>('harian');
  const [fastMovingDays, setFastMovingDays] = useState<7 | 30>(7);

  useEffect(() => {
    async function load() {
      const [p, t, e] = await Promise.all([
        getProducts(),
        getTransactions(),
        getExpenses(),
      ]);
      setProducts(p);
      setTransactions(t);
      setExpenses(e);
      setLoading(false);
    }
    load();
  }, []);

  const metrics = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const omzetHariIni = transactions
      .filter((t) => t.created_at.startsWith(todayStr))
      .reduce((sum, t) => sum + Number(t.total_amount), 0);

    const monthTx = transactions.filter((t) => {
      const d = new Date(t.created_at);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const omzetBulanIni = monthTx.reduce(
      (sum, t) => sum + Number(t.total_amount),
      0
    );

    const totalPengeluaran = expenses
      .filter((e) => {
        const d = new Date(e.expense_date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const grossProfitBulanIni = monthTx.reduce(
      (sum, t) => sum + Number(t.net_profit),
      0
    );
    const labaBersih = grossProfitBulanIni - totalPengeluaran;

    return {
      omzetHariIni,
      omzetBulanIni,
      totalPengeluaran,
      labaBersih,
    };
  }, [transactions, expenses]);

  const chartData = useMemo(() => {
    const now = new Date();
    if (chartMode === 'harian') {
      const days: {
        label: string;
        omzet: number;
        pengeluaran: number;
        laba: number;
      }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const dateKey = d.toISOString().split('T')[0];
        const label = new Intl.DateTimeFormat('id-ID', {
          day: '2-digit',
          month: 'short',
        }).format(d);

        const dayTx = transactions.filter((t) =>
          t.created_at.startsWith(dateKey)
        );
        const omzet = dayTx.reduce((s, t) => s + Number(t.total_amount), 0);
        const txProfit = dayTx.reduce((s, t) => s + Number(t.net_profit), 0);
        const pengeluaran = expenses
          .filter((e) => e.expense_date === dateKey)
          .reduce((s, e) => s + Number(e.amount), 0);

        days.push({
          label,
          omzet,
          pengeluaran,
          laba: Math.max(0, txProfit - pengeluaran),
        });
      }
      return days;
    } else {
      const months: {
        label: string;
        omzet: number;
        pengeluaran: number;
        laba: number;
      }[] = [];
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const m = d.getMonth();
        const y = d.getFullYear();
        const label = new Intl.DateTimeFormat('id-ID', {
          month: 'short',
        }).format(d);

        const mTx = transactions.filter((t) => {
          const td = new Date(t.created_at);
          return td.getMonth() === m && td.getFullYear() === y;
        });
        const omzet = mTx.reduce((s, t) => s + Number(t.total_amount), 0);
        const txProfit = mTx.reduce((s, t) => s + Number(t.net_profit), 0);
        const pengeluaran = expenses
          .filter((e) => {
            const ed = new Date(e.expense_date);
            return ed.getMonth() === m && ed.getFullYear() === y;
          })
          .reduce((s, e) => s + Number(e.amount), 0);

        months.push({
          label,
          omzet,
          pengeluaran,
          laba: Math.max(0, txProfit - pengeluaran),
        });
      }
      return months;
    }
  }, [chartMode, transactions, expenses]);

  const maxChartVal = useMemo(() => {
    const max = Math.max(
      ...chartData.flatMap((d) => [d.omzet, d.pengeluaran, d.laba]),
      100000
    );
    return max;
  }, [chartData]);

  const fastMovingItems = useMemo(() => {
    const cutoff = Date.now() - fastMovingDays * 24 * 3600 * 1000;
    const map = new Map<
      string,
      { name: string; grade: Grade; qty: number; revenue: number }
    >();

    transactions
      .filter((t) => new Date(t.created_at).getTime() >= cutoff)
      .forEach((t) => {
        (t.items || []).forEach((item) => {
          const key = `${item.product_name}__${item.grade}`;
          const existing = map.get(key);
          if (existing) {
            existing.qty += item.qty;
            existing.revenue += item.subtotal;
          } else {
            map.set(key, {
              name: item.product_name,
              grade: item.grade,
              qty: item.qty,
              revenue: item.subtotal,
            });
          }
        });
      });

    return Array.from(map.values())
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  }, [transactions, fastMovingDays]);

  const lowStockProducts = useMemo(() => {
    return products
      .filter((p) => p.stock < 5)
      .sort((a, b) => a.stock - b.stock);
  }, [products]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-white rounded-xl border border-[#E2E8F0]" />
          ))}
        </div>
        <div className="h-72 bg-white rounded-xl border border-[#E2E8F0]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Omzet Hari Ini
            </span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#3B82B6] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800 tabular-nums">
            {formatRupiah(metrics.omzetHariIni)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Penjualan tercatat hari ini</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Omzet Bulan Ini
            </span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#3B82B6] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800 tabular-nums">
            {formatRupiah(metrics.omzetBulanIni)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Akumulasi bulan berjalan</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Pengeluaran
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800 tabular-nums">
            {formatRupiah(metrics.totalPengeluaran)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Biaya operasional bulan ini</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Laba Bersih
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#84B844] flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p
            className={`mt-3 text-2xl font-bold tabular-nums ${
              metrics.labaBersih >= 0 ? 'text-[#84B844]' : 'text-rose-600'
            }`}
          >
            {formatRupiah(metrics.labaBersih)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Setelah HPP, admin &amp; operasional
          </p>
        </div>
      </div>

      {/* Chart Section (Max height 280px) */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              Perbandingan Omzet, Pengeluaran &amp; Laba Bersih
            </h2>
            <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#3B82B6]" />
                Omzet
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                Pengeluaran
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#84B844]" />
                Laba Bersih
              </span>
            </div>
          </div>

          <div className="inline-flex rounded-lg border border-[#E2E8F0] p-0.5 bg-slate-50 self-start">
            <button
              type="button"
              onClick={() => setChartMode('harian')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                chartMode === 'harian'
                  ? 'bg-[#3B82B6] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Harian
            </button>
            <button
              type="button"
              onClick={() => setChartMode('bulanan')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                chartMode === 'bulanan'
                  ? 'bg-[#3B82B6] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bulanan
            </button>
          </div>
        </div>

        {/* Bar Chart Container strictly <= 280px */}
        <div className="h-[220px] max-h-[280px] flex items-end gap-2 sm:gap-4 pt-4 border-b border-slate-100">
          {chartData.map((d, idx) => (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center h-full justify-end group"
            >
              <div className="w-full flex items-end justify-center gap-1 h-[180px]">
                <div
                  title={`Omzet: ${formatRupiah(d.omzet)}`}
                  style={{
                    height: `${Math.max(4, (d.omzet / maxChartVal) * 100)}%`,
                  }}
                  className="w-2.5 sm:w-4 bg-[#3B82B6] rounded-t transition-all"
                />
                <div
                  title={`Pengeluaran: ${formatRupiah(d.pengeluaran)}`}
                  style={{
                    height: `${Math.max(4, (d.pengeluaran / maxChartVal) * 100)}%`,
                  }}
                  className="w-2.5 sm:w-4 bg-amber-400 rounded-t transition-all"
                />
                <div
                  title={`Laba: ${formatRupiah(d.laba)}`}
                  style={{
                    height: `${Math.max(4, (d.laba / maxChartVal) * 100)}%`,
                  }}
                  className="w-2.5 sm:w-4 bg-[#84B844] rounded-t transition-all"
                />
              </div>
              <span className="mt-2 text-[11px] text-slate-500 font-medium">
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2-Column Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fast-Moving Items */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#3B82B6]" />
              <h2 className="text-base font-semibold text-slate-800">
                Produk Paling Cepat Laku
              </h2>
            </div>
            <div className="inline-flex rounded-lg border border-[#E2E8F0] p-0.5 bg-slate-50">
              <button
                type="button"
                onClick={() => setFastMovingDays(7)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                  fastMovingDays === 7
                    ? 'bg-[#3B82B6] text-white'
                    : 'text-slate-600'
                }`}
              >
                7 Hari
              </button>
              <button
                type="button"
                onClick={() => setFastMovingDays(30)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                  fastMovingDays === 30
                    ? 'bg-[#3B82B6] text-white'
                    : 'text-slate-600'
                }`}
              >
                30 Hari
              </button>
            </div>
          </div>

          {fastMovingItems.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Belum ada data penjualan pada periode ini.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {fastMovingItems.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {item.name}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <GradeBadge grade={item.grade} />
                      <span className="text-xs text-slate-500 tabular-nums">
                        {formatRupiah(item.revenue)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-slate-800 tabular-nums">
                      {item.qty} pcs
                    </span>
                    <p className="text-[11px] text-slate-400">Terjual</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h2 className="text-base font-semibold text-slate-800">
                Peringatan Stok Menipis (&lt; 5 pcs)
              </h2>
            </div>
            <Link
              href="/produk"
              className="text-xs font-medium text-[#3B82B6] hover:underline flex items-center gap-1"
            >
              Kelola Stok <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Semua stok varian topi dalam kondisi aman.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {p.name} ({p.color})
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <GradeBadge grade={p.grade} />
                      <span className="text-xs text-slate-500">
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 tabular-nums shrink-0">
                    Sisa {p.stock} pcs
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
