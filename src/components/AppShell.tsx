'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Receipt,
  FileSpreadsheet,
  Menu,
  X,
  Store,
  Database,
  LogOut,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/produk', label: 'Produk & Stok', icon: Package },
  { href: '/penjualan', label: 'Kasir & Penjualan', icon: ShoppingCart },
  { href: '/pengeluaran', label: 'Pengeluaran', icon: Receipt },
  { href: '/laporan', label: 'Laporan Laba Rugi', icon: FileSpreadsheet },
];

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard Ringkasan',
  '/produk': 'Manajemen Varian & Stok',
  '/penjualan': 'Transaksi Penjualan',
  '/pengeluaran': 'Pengeluaran Operasional',
  '/laporan': 'Laporan Laba Rugi',
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === '/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/login');
    router.refresh();
  };

  const getPageTitle = () => {
    if (pathname.startsWith('/penjualan/')) return 'Detail & Cetak Dokumen';
    return PAGE_TITLES[pathname] || 'CapBook';
  };

  return (
    <div className="min-h-screen flex bg-[#F3F7FA] text-slate-800">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden no-print"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[240px] shrink-0 bg-[#3B82B6] text-white flex flex-col transition-transform duration-200 ease-in-out no-print ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/15">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
              <Store className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight block leading-none">
                CapBook
              </span>
              <span className="text-[11px] text-sky-100/80">
                Pembukuan Bisnis Topi
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 rounded-md hover:bg-white/10"
            aria-label="Tutup menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#2B6CB0] text-white border-l-4 border-[#FACC15] pl-2.5'
                    : 'text-sky-50 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/15 space-y-3 text-xs text-sky-100/90">
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isSupabaseConfigured ? 'Terhubung Supabase' : 'Mode Demo Lokal'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white bg-white/10 hover:bg-white/20 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-[#E2E8F0] px-4 lg:px-8 flex items-center justify-between shrink-0 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-slate-800 truncate">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                CapBook Store
              </p>
              <p className="text-xs text-slate-500">
                Pusat Grosir &amp; Eceran Topi
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#3B82B6]/10 text-[#3B82B6] flex items-center justify-center font-semibold text-sm border border-[#3B82B6]/20">
              CB
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
