'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Printer,
  Download,
  CheckCircle2,
  Store,
} from 'lucide-react';
import {
  getTransactionById,
  updateTransactionStatus,
} from '@/lib/data-service';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { Transaction } from '@/types';
import { GradeBadge } from '@/components/GradeBadge';

export default function InvoiceDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [tx, setTx] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const data = await getTransactionById(id);
      setTx(data);
      setLoading(false);
    }
    load();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const handleMarkLunas = async () => {
    if (!tx || tx.payment_status === 'LUNAS') return;
    setUpdating(true);
    try {
      const updated = await updateTransactionStatus(tx.id, 'LUNAS');
      if (updated) setTx(updated);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-8 text-center text-slate-500">
        Memuat dokumen transaksi...
      </div>
    );
  }

  if (!tx) {
    return (
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-8 text-center space-y-3">
        <p className="text-slate-600">Transaksi tidak ditemukan.</p>
        <Link
          href="/penjualan"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B82B6] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Penjualan
        </Link>
      </div>
    );
  }

  const isGrosir = tx.customer_type === 'grosir';

  return (
    <div className="space-y-4">
      <div className="no-print">
        <Link
          href="/penjualan"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#3B82B6]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Penjualan
        </Link>
      </div>

      {/* 2-Column Layout: Left White Paper, Right "Tindakan Lain" */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: White Paper Invoice / Nota */}
        <div className="lg:col-span-2 flex justify-center">
          <div className="print-only-container w-full max-w-2xl bg-white rounded-xl border border-[#E2E8F0] p-6 sm:p-10 shadow-sm relative overflow-hidden">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#3B82B6] text-white flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    CapBook Store
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pusat Grosir &amp; Eceran Topi Berkualitas
                  </p>
                  <p className="text-xs text-slate-500">
                    Jl. Merdeka No. 88, Bandung | WA: 0812-3456-7890
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <h1 className="text-xl font-bold text-[#3B82B6] tracking-tight">
                  {isGrosir ? 'INVOICE GROSIR' : 'NOTA PENJUALAN'}
                </h1>
                <p className="text-sm font-semibold text-slate-700 mt-0.5">
                  {tx.invoice_number}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {formatDateTime(tx.created_at)}
                </p>
              </div>
            </div>

            {/* Customer & Status Info */}
            <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-100 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {isGrosir ? 'Tagihan Untuk' : 'Pembeli'}
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {tx.customer_name}
                </p>
                <p className="text-xs text-slate-500 capitalize">
                  Tipe: {tx.customer_type} | Kanal: {tx.channel}
                </p>
              </div>

              <div className="sm:text-right flex sm:flex-col sm:items-end justify-between">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Status Pembayaran
                </p>
                <span
                  className={`mt-1 inline-flex items-center px-3 py-1 rounded-md text-xs font-bold tracking-wider border-2 ${
                    tx.payment_status === 'LUNAS'
                      ? 'border-[#84B844] text-[#84B844] bg-[#84B844]/10'
                      : 'border-amber-500 text-amber-600 bg-amber-50'
                  }`}
                >
                  {tx.payment_status}
                </span>
              </div>
            </div>

            {/* Items Table */}
            <div className="py-5">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                    <th className="py-2.5 pr-3">Produk Topi</th>
                    <th className="py-2.5 px-2">Grade</th>
                    <th className="py-2.5 px-2 text-right">Qty</th>
                    {isGrosir && (
                      <th className="py-2.5 px-2 text-right">Harga Grosir</th>
                    )}
                    <th className="py-2.5 pl-2 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(tx.items || []).map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3 pr-3 font-medium text-slate-800">
                        {item.product_name}
                      </td>
                      <td className="py-3 px-2">
                        <GradeBadge grade={item.grade} />
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums">
                        {item.qty} pcs
                      </td>
                      {isGrosir && (
                        <td className="py-3 px-2 text-right tabular-nums text-slate-600">
                          {formatRupiah(item.unit_price)}
                        </td>
                      )}
                      <td className="py-3 pl-2 text-right tabular-nums font-medium text-slate-800">
                        {formatRupiah(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <div className="w-full sm:w-64 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatRupiah(tx.subtotal)}
                  </span>
                </div>
                {tx.discount > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Diskon</span>
                    <span className="tabular-nums">
                      -{formatRupiah(tx.discount)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 flex justify-between items-center font-bold text-base text-slate-800">
                  <span>Total Akhir</span>
                  <span className="text-[#3B82B6] tabular-nums">
                    {formatRupiah(tx.total_amount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-dashed border-slate-200 text-center text-xs text-slate-400">
              Terima kasih telah berbelanja di CapBook Store.
            </div>
          </div>
        </div>

        {/* Right: Tindakan Lain Panel */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-3 no-print">
          <h3 className="text-sm font-semibold text-slate-800 border-b border-slate-100 pb-2.5">
            Tindakan Lain
          </h3>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full py-2.5 px-4 bg-[#3B82B6] hover:bg-[#2B6CB0] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Cetak {isGrosir ? 'Invoice' : 'Nota'}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Unduh PDF
          </button>

          {tx.payment_status !== 'LUNAS' && (
            <button
              type="button"
              onClick={handleMarkLunas}
              disabled={updating}
              className="w-full py-2.5 px-4 bg-[#84B844] hover:bg-[#74a33a] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              {updating ? 'Memperbarui...' : 'Tandai Lunas'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
