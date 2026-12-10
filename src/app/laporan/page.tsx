'use client';

import React, { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { FileSpreadsheet, Download, Filter } from 'lucide-react';
import { getExpenses, getTransactions } from '@/lib/data-service';
import { formatDate, formatRupiah } from '@/lib/format';
import { Expense, Grade, Transaction } from '@/types';

interface LedgerRow {
  id: string;
  date: string;
  type: 'PEMASUKAN' | 'PENGELUARAN';
  reference: string;
  description: string;
  grades: Grade[];
  amount: number;
  hpp: number;
  adminFee: number;
}

export default function LaporanPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'PEMASUKAN' | 'PENGELUARAN'>('ALL');
  const [filterGrade, setFilterGrade] = useState<'ALL' | Grade>('ALL');

  useEffect(() => {
    async function load() {
      const [t, e] = await Promise.all([getTransactions(), getExpenses()]);
      setTransactions(t);
      setExpenses(e);
      setLoading(false);
    }
    load();
  }, []);

  const combinedRows = useMemo(() => {
    const txRows: LedgerRow[] = transactions.map((t) => {
      const items = t.items || [];
      const hpp = items.reduce((s, i) => s + i.cost_price * i.qty, 0);
      const grades = Array.from(new Set(items.map((i) => i.grade)));
      return {
        id: t.id,
        date: t.created_at.split('T')[0],
        type: 'PEMASUKAN',
        reference: t.invoice_number,
        description: `${t.customer_name} (${t.customer_type} - ${t.channel})`,
        grades,
        amount: Number(t.total_amount),
        hpp,
        adminFee: Number(t.admin_fee),
      };
    });

    const expRows: LedgerRow[] = expenses.map((e) => ({
      id: e.id,
      date: e.expense_date,
      type: 'PENGELUARAN',
      reference: e.category,
      description: e.title,
      grades: [],
      amount: Number(e.amount),
      hpp: 0,
      adminFee: 0,
    }));

    return [...txRows, ...expRows]
      .filter((row) => {
        if (startDate && row.date < startDate) return false;
        if (endDate && row.date > endDate) return false;
        if (filterType !== 'ALL' && row.type !== filterType) return false;
        if (filterGrade !== 'ALL') {
          if (row.type === 'PENGELUARAN') return false;
          if (!row.grades.includes(filterGrade)) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, expenses, startDate, endDate, filterType, filterGrade]);

  const pnl = useMemo(() => {
    const totalOmzet = combinedRows
      .filter((r) => r.type === 'PEMASUKAN')
      .reduce((s, r) => s + r.amount, 0);
    const totalHpp = combinedRows
      .filter((r) => r.type === 'PEMASUKAN')
      .reduce((s, r) => s + r.hpp, 0);
    const totalAdmin = combinedRows
      .filter((r) => r.type === 'PEMASUKAN')
      .reduce((s, r) => s + r.adminFee, 0);
    const totalOperasional = combinedRows
      .filter((r) => r.type === 'PENGELUARAN')
      .reduce((s, r) => s + r.amount, 0);
    const labaBersih = totalOmzet - totalHpp - totalAdmin - totalOperasional;

    return {
      totalOmzet,
      totalHpp,
      totalAdmin,
      totalOperasional,
      labaBersih,
    };
  }, [combinedRows]);

  const buildExportData = () => {
    return combinedRows.map((r) => ({
      Tanggal: r.date,
      Tipe: r.type,
      Referensi: r.reference,
      Keterangan: r.description,
      Grade: r.grades.join(', ') || '-',
      Nominal: r.type === 'PEMASUKAN' ? r.amount : -r.amount,
      HPP: r.hpp,
      'Biaya Admin': r.adminFee,
    }));
  };

  const handleExportExcel = () => {
    const rows = buildExportData();
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan Laba Rugi');
    XLSX.writeFile(wb, `CapBook-Laporan-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const handleExportCSV = () => {
    const rows = buildExportData();
    const ws = XLSX.utils.json_to_sheet(rows);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CapBook-Laporan-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* P&L Summary Card */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              Ringkasan Laporan Laba Rugi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Kalkulasi otomatis berdasarkan filter aktif di bawah
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#84B844] hover:bg-[#74a33a] text-white text-sm font-medium rounded-lg transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Unduh Rekap Excel (.xlsx)
            </button>
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-sm font-medium rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              Unduh CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4">
          <div>
            <p className="text-xs text-slate-500">Total Omzet</p>
            <p className="text-lg font-bold text-[#3B82B6] tabular-nums mt-1">
              {formatRupiah(pnl.totalOmzet)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Total HPP</p>
            <p className="text-lg font-bold text-slate-700 tabular-nums mt-1">
              -{formatRupiah(pnl.totalHpp)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Biaya Admin</p>
            <p className="text-lg font-bold text-slate-700 tabular-nums mt-1">
              -{formatRupiah(pnl.totalAdmin)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Operasional</p>
            <p className="text-lg font-bold text-amber-600 tabular-nums mt-1">
              -{formatRupiah(pnl.totalOperasional)}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-slate-50 rounded-lg p-3 border border-slate-100">
            <p className="text-xs font-medium text-slate-500">Laba Bersih</p>
            <p
              className={`text-lg font-bold tabular-nums mt-1 ${
                pnl.labaBersih >= 0 ? 'text-[#84B844]' : 'text-rose-600'
              }`}
            >
              {formatRupiah(pnl.labaBersih)}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase mr-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </div>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg"
          aria-label="Tanggal mulai"
        />
        <span className="text-slate-400 text-sm">s/d</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg"
          aria-label="Tanggal akhir"
        />

        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(
              e.target.value as 'ALL' | 'PEMASUKAN' | 'PENGELUARAN'
            )
          }
          className="px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg bg-white"
        >
          <option value="ALL">Semua Tipe</option>
          <option value="PEMASUKAN">Pemasukan</option>
          <option value="PENGELUARAN">Pengeluaran</option>
        </select>

        <select
          value={filterGrade}
          onChange={(e) => setFilterGrade(e.target.value as 'ALL' | Grade)}
          className="px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg bg-white"
        >
          <option value="ALL">Semua Grade</option>
          <option value="A">Grade A</option>
          <option value="B">Grade B</option>
          <option value="C">Grade C</option>
          <option value="D">Grade D</option>
        </select>
      </div>

      {/* Combined Ledger Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Tipe</th>
                <th className="py-3 px-4">Referensi</th>
                <th className="py-3 px-4">Keterangan</th>
                <th className="py-3 px-4 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    Memuat laporan...
                  </td>
                </tr>
              ) : combinedRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    Tidak ada data pada rentang filter ini.
                  </td>
                </tr>
              ) : (
                combinedRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {formatDate(row.date)}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          row.type === 'PEMASUKAN'
                            ? 'bg-[#84B844]/15 text-[#5c8529]'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">
                      {row.reference}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {row.description}
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-semibold tabular-nums ${
                        row.type === 'PEMASUKAN'
                          ? 'text-[#84B844]'
                          : 'text-rose-600'
                      }`}
                    >
                      {row.type === 'PEMASUKAN' ? '+' : '-'}
                      {formatRupiah(row.amount)}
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
