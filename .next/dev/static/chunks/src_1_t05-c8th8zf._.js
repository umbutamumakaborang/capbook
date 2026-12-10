(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/laporan/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LaporanPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/xlsx/xlsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.mjs [app-client] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.mjs [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function LaporanPage() {
    _s();
    const [transactions, setTransactions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [startDate, setStartDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [endDate, setEndDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [filterType, setFilterType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const [filterGrade, setFilterGrade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LaporanPage.useEffect": ()=>{
            async function load() {
                const [t, e] = await Promise.all([
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransactions"])(),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getExpenses"])()
                ]);
                setTransactions(t);
                setExpenses(e);
                setLoading(false);
            }
            load();
        }
    }["LaporanPage.useEffect"], []);
    const combinedRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LaporanPage.useMemo[combinedRows]": ()=>{
            const txRows = transactions.map({
                "LaporanPage.useMemo[combinedRows].txRows": (t)=>{
                    const items = t.items || [];
                    const hpp = items.reduce({
                        "LaporanPage.useMemo[combinedRows].txRows.hpp": (s, i)=>s + i.cost_price * i.qty
                    }["LaporanPage.useMemo[combinedRows].txRows.hpp"], 0);
                    const grades = Array.from(new Set(items.map({
                        "LaporanPage.useMemo[combinedRows].txRows.grades": (i)=>i.grade
                    }["LaporanPage.useMemo[combinedRows].txRows.grades"])));
                    return {
                        id: t.id,
                        date: t.created_at.split('T')[0],
                        type: 'PEMASUKAN',
                        reference: t.invoice_number,
                        description: `${t.customer_name} (${t.customer_type} - ${t.channel})`,
                        grades,
                        amount: Number(t.total_amount),
                        hpp,
                        adminFee: Number(t.admin_fee)
                    };
                }
            }["LaporanPage.useMemo[combinedRows].txRows"]);
            const expRows = expenses.map({
                "LaporanPage.useMemo[combinedRows].expRows": (e)=>({
                        id: e.id,
                        date: e.expense_date,
                        type: 'PENGELUARAN',
                        reference: e.category,
                        description: e.title,
                        grades: [],
                        amount: Number(e.amount),
                        hpp: 0,
                        adminFee: 0
                    })
            }["LaporanPage.useMemo[combinedRows].expRows"]);
            return [
                ...txRows,
                ...expRows
            ].filter({
                "LaporanPage.useMemo[combinedRows]": (row)=>{
                    if (startDate && row.date < startDate) return false;
                    if (endDate && row.date > endDate) return false;
                    if (filterType !== 'ALL' && row.type !== filterType) return false;
                    if (filterGrade !== 'ALL') {
                        if (row.type === 'PENGELUARAN') return false;
                        if (!row.grades.includes(filterGrade)) return false;
                    }
                    return true;
                }
            }["LaporanPage.useMemo[combinedRows]"]).sort({
                "LaporanPage.useMemo[combinedRows]": (a, b)=>b.date.localeCompare(a.date)
            }["LaporanPage.useMemo[combinedRows]"]);
        }
    }["LaporanPage.useMemo[combinedRows]"], [
        transactions,
        expenses,
        startDate,
        endDate,
        filterType,
        filterGrade
    ]);
    const pnl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LaporanPage.useMemo[pnl]": ()=>{
            const totalOmzet = combinedRows.filter({
                "LaporanPage.useMemo[pnl].totalOmzet": (r)=>r.type === 'PEMASUKAN'
            }["LaporanPage.useMemo[pnl].totalOmzet"]).reduce({
                "LaporanPage.useMemo[pnl].totalOmzet": (s, r)=>s + r.amount
            }["LaporanPage.useMemo[pnl].totalOmzet"], 0);
            const totalHpp = combinedRows.filter({
                "LaporanPage.useMemo[pnl].totalHpp": (r)=>r.type === 'PEMASUKAN'
            }["LaporanPage.useMemo[pnl].totalHpp"]).reduce({
                "LaporanPage.useMemo[pnl].totalHpp": (s, r)=>s + r.hpp
            }["LaporanPage.useMemo[pnl].totalHpp"], 0);
            const totalAdmin = combinedRows.filter({
                "LaporanPage.useMemo[pnl].totalAdmin": (r)=>r.type === 'PEMASUKAN'
            }["LaporanPage.useMemo[pnl].totalAdmin"]).reduce({
                "LaporanPage.useMemo[pnl].totalAdmin": (s, r)=>s + r.adminFee
            }["LaporanPage.useMemo[pnl].totalAdmin"], 0);
            const totalOperasional = combinedRows.filter({
                "LaporanPage.useMemo[pnl].totalOperasional": (r)=>r.type === 'PENGELUARAN'
            }["LaporanPage.useMemo[pnl].totalOperasional"]).reduce({
                "LaporanPage.useMemo[pnl].totalOperasional": (s, r)=>s + r.amount
            }["LaporanPage.useMemo[pnl].totalOperasional"], 0);
            const labaBersih = totalOmzet - totalHpp - totalAdmin - totalOperasional;
            return {
                totalOmzet,
                totalHpp,
                totalAdmin,
                totalOperasional,
                labaBersih
            };
        }
    }["LaporanPage.useMemo[pnl]"], [
        combinedRows
    ]);
    const buildExportData = ()=>{
        return combinedRows.map((r)=>({
                Tanggal: r.date,
                Tipe: r.type,
                Referensi: r.reference,
                Keterangan: r.description,
                Grade: r.grades.join(', ') || '-',
                Nominal: r.type === 'PEMASUKAN' ? r.amount : -r.amount,
                HPP: r.hpp,
                'Biaya Admin': r.adminFee
            }));
    };
    const handleExportExcel = ()=>{
        const rows = buildExportData();
        const ws = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["utils"].json_to_sheet(rows);
        const wb = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["utils"].book_new();
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["utils"].book_append_sheet(wb, ws, 'Laporan Laba Rugi');
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeFile"](wb, `CapBook-Laporan-${new Date().toISOString().split('T')[0]}.xlsx`);
    };
    const handleExportCSV = ()=>{
        const rows = buildExportData();
        const ws = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["utils"].json_to_sheet(rows);
        const csv = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["utils"].sheet_to_csv(ws);
        const blob = new Blob([
            csv
        ], {
            type: 'text/csv;charset=utf-8;'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CapBook-Laporan-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl border border-[#E2E8F0] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-base font-semibold text-slate-800",
                                        children: "Ringkasan Laporan Laba Rugi"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 150,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500 mt-0.5",
                                        children: "Kalkulasi otomatis berdasarkan filter aktif di bawah"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 153,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleExportExcel,
                                        className: "inline-flex items-center gap-2 px-4 py-2 bg-[#84B844] hover:bg-[#74a33a] text-white text-sm font-medium rounded-lg transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 163,
                                                columnNumber: 15
                                            }, this),
                                            "Unduh Rekap Excel (.xlsx)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleExportCSV,
                                        className: "inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-sm font-medium rounded-lg transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 171,
                                                columnNumber: 15
                                            }, this),
                                            "Unduh CSV"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500",
                                        children: "Total Omzet"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg font-bold text-[#3B82B6] tabular-nums mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(pnl.totalOmzet)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 180,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500",
                                        children: "Total HPP"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg font-bold text-slate-700 tabular-nums mt-1",
                                        children: [
                                            "-",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(pnl.totalHpp)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 186,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 184,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500",
                                        children: "Biaya Admin"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg font-bold text-slate-700 tabular-nums mt-1",
                                        children: [
                                            "-",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(pnl.totalAdmin)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 190,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500",
                                        children: "Operasional"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg font-bold text-amber-600 tabular-nums mt-1",
                                        children: [
                                            "-",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(pnl.totalOperasional)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 198,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-2 sm:col-span-1 bg-slate-50 rounded-lg p-3 border border-slate-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-medium text-slate-500",
                                        children: "Laba Bersih"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `text-lg font-bold tabular-nums mt-1 ${pnl.labaBersih >= 0 ? 'text-[#84B844]' : 'text-rose-600'}`,
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(pnl.labaBersih)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 204,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/laporan/page.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl border border-[#E2E8F0] p-4 flex flex-wrap items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase mr-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                className: "w-3.5 h-3.5"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this),
                            " Filter:"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "date",
                        value: startDate,
                        onChange: (e)=>setStartDate(e.target.value),
                        className: "px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg",
                        "aria-label": "Tanggal mulai"
                    }, void 0, false, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-slate-400 text-sm",
                        children: "s/d"
                    }, void 0, false, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "date",
                        value: endDate,
                        onChange: (e)=>setEndDate(e.target.value),
                        className: "px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg",
                        "aria-label": "Tanggal akhir"
                    }, void 0, false, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterType,
                        onChange: (e)=>setFilterType(e.target.value),
                        className: "px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg bg-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "ALL",
                                children: "Semua Tipe"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 245,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "PEMASUKAN",
                                children: "Pemasukan"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 246,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "PENGELUARAN",
                                children: "Pengeluaran"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filterGrade,
                        onChange: (e)=>setFilterGrade(e.target.value),
                        className: "px-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg bg-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "ALL",
                                children: "Semua Grade"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "A",
                                children: "Grade A"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 256,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "B",
                                children: "Grade B"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "C",
                                children: "Grade C"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "D",
                                children: "Grade D"
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 259,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/laporan/page.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl border border-[#E2E8F0] overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overflow-x-auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full text-left border-collapse text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "bg-slate-50 border-b border-[#E2E8F0] text-xs font-semibold text-slate-500 uppercase",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-4",
                                            children: "Tanggal"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/laporan/page.tsx",
                                            lineNumber: 269,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-4",
                                            children: "Tipe"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/laporan/page.tsx",
                                            lineNumber: 270,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-4",
                                            children: "Referensi"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/laporan/page.tsx",
                                            lineNumber: 271,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-4",
                                            children: "Keterangan"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/laporan/page.tsx",
                                            lineNumber: 272,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-4 text-right",
                                            children: "Nominal"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/laporan/page.tsx",
                                            lineNumber: 273,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/laporan/page.tsx",
                                    lineNumber: 268,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 267,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                className: "divide-y divide-slate-100",
                                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: 5,
                                        className: "py-8 text-center text-slate-400",
                                        children: "Memuat laporan..."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 279,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/laporan/page.tsx",
                                    lineNumber: 278,
                                    columnNumber: 17
                                }, this) : combinedRows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: 5,
                                        className: "py-8 text-center text-slate-500",
                                        children: "Tidak ada data pada rentang filter ini."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/laporan/page.tsx",
                                    lineNumber: 284,
                                    columnNumber: 17
                                }, this) : combinedRows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "hover:bg-slate-50/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-4 text-slate-500 whitespace-nowrap",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(row.date)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 292,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${row.type === 'PEMASUKAN' ? 'bg-[#84B844]/15 text-[#5c8529]' : 'bg-amber-100 text-amber-800'}`,
                                                    children: row.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/laporan/page.tsx",
                                                    lineNumber: 296,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 295,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-4 font-medium text-slate-700",
                                                children: row.reference
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 306,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-4 text-slate-600",
                                                children: row.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 309,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: `py-3 px-4 text-right font-semibold tabular-nums ${row.type === 'PEMASUKAN' ? 'text-[#84B844]' : 'text-rose-600'}`,
                                                children: [
                                                    row.type === 'PEMASUKAN' ? '+' : '-',
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatRupiah"])(row.amount)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/laporan/page.tsx",
                                                lineNumber: 312,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, row.id, true, {
                                        fileName: "[project]/src/app/laporan/page.tsx",
                                        lineNumber: 291,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/laporan/page.tsx",
                                lineNumber: 276,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/laporan/page.tsx",
                        lineNumber: 266,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/laporan/page.tsx",
                    lineNumber: 265,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/laporan/page.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/laporan/page.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
_s(LaporanPage, "BgMs47+He/Z+OSnoC7HPbesxMRk=");
_c = LaporanPage;
var _c;
__turbopack_context__.k.register(_c, "LaporanPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/data-service.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createExpense",
    ()=>createExpense,
    "createProduct",
    ()=>createProduct,
    "createTransaction",
    ()=>createTransaction,
    "deleteExpense",
    ()=>deleteExpense,
    "deleteProduct",
    ()=>deleteProduct,
    "getExpenses",
    ()=>getExpenses,
    "getProducts",
    ()=>getProducts,
    "getTransactionById",
    ()=>getTransactionById,
    "getTransactions",
    ()=>getTransactions,
    "updateProduct",
    ()=>updateProduct,
    "updateTransactionStatus",
    ()=>updateTransactionStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/mock-data.ts [app-client] (ecmascript)");
;
;
const STORAGE_KEYS = {
    PRODUCTS: 'capbook_products_v1',
    TRANSACTIONS: 'capbook_transactions_v1',
    EXPENSES: 'capbook_expenses_v1'
};
function getLocal(key, fallback) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) {
            window.localStorage.setItem(key, JSON.stringify(fallback));
            return fallback;
        }
        return JSON.parse(raw);
    } catch  {
        return fallback;
    }
}
function setLocal(key, data) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        window.localStorage.setItem(key, JSON.stringify(data));
    } catch  {
    // ignore quota errors
    }
}
async function getProducts() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').select('*').order('created_at', {
            ascending: false
        });
        if (!error && data) return data;
    }
    return getLocal(STORAGE_KEYS.PRODUCTS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PRODUCTS"]);
}
async function createProduct(product) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').insert([
            product
        ]).select().single();
        if (!error && data) return data;
    }
    const newProduct = {
        ...product,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString()
    };
    const current = getLocal(STORAGE_KEYS.PRODUCTS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PRODUCTS"]);
    setLocal(STORAGE_KEYS.PRODUCTS, [
        newProduct,
        ...current
    ]);
    return newProduct;
}
async function updateProduct(id, updates) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').update(updates).eq('id', id).select().single();
        if (!error && data) return data;
    }
    const current = getLocal(STORAGE_KEYS.PRODUCTS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PRODUCTS"]);
    const updated = current.map((p)=>p.id === id ? {
            ...p,
            ...updates
        } : p);
    setLocal(STORAGE_KEYS.PRODUCTS, updated);
    return updated.find((p)=>p.id === id) || null;
}
async function deleteProduct(id) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').delete().eq('id', id);
        if (!error) return;
    }
    const current = getLocal(STORAGE_KEYS.PRODUCTS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PRODUCTS"]);
    setLocal(STORAGE_KEYS.PRODUCTS, current.filter((p)=>p.id !== id));
}
async function getTransactions() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('transactions').select('*, items:transaction_items(*)').order('created_at', {
            ascending: false
        });
        if (!error && data) return data;
    }
    return getLocal(STORAGE_KEYS.TRANSACTIONS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TRANSACTIONS"]);
}
async function getTransactionById(id) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('transactions').select('*, items:transaction_items(*)').eq('id', id).single();
        if (!error && data) return data;
    }
    const current = getLocal(STORAGE_KEYS.TRANSACTIONS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TRANSACTIONS"]);
    return current.find((t)=>t.id === id) || null;
}
async function createTransaction(tx, items) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data: txData, error: txError } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('transactions').insert([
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
                payment_status: tx.payment_status
            }
        ]).select().single();
        if (!txError && txData) {
            const itemsToInsert = items.map((item)=>({
                    transaction_id: txData.id,
                    product_id: item.product_id,
                    product_name: item.product_name,
                    grade: item.grade,
                    qty: item.qty,
                    unit_price: item.unit_price,
                    cost_price: item.cost_price,
                    subtotal: item.subtotal
                }));
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('transaction_items').insert(itemsToInsert);
            // Deduct stock in Supabase
            for (const item of items){
                if (item.product_id) {
                    const { data: prod } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').select('stock').eq('id', item.product_id).single();
                    if (prod) {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('products').update({
                            stock: Math.max(0, prod.stock - item.qty)
                        }).eq('id', item.product_id);
                    }
                }
            }
            return {
                ...txData,
                items
            };
        }
    }
    // Fallback localStorage
    const newTx = {
        ...tx,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        items
    };
    const currentTx = getLocal(STORAGE_KEYS.TRANSACTIONS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TRANSACTIONS"]);
    setLocal(STORAGE_KEYS.TRANSACTIONS, [
        newTx,
        ...currentTx
    ]);
    // Deduct stock locally
    const currentProducts = getLocal(STORAGE_KEYS.PRODUCTS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PRODUCTS"]);
    const updatedProducts = currentProducts.map((p)=>{
        const sold = items.find((i)=>i.product_id === p.id);
        if (sold) {
            return {
                ...p,
                stock: Math.max(0, p.stock - sold.qty)
            };
        }
        return p;
    });
    setLocal(STORAGE_KEYS.PRODUCTS, updatedProducts);
    return newTx;
}
async function updateTransactionStatus(id, payment_status) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('transactions').update({
            payment_status
        }).eq('id', id).select('*, items:transaction_items(*)').single();
        if (!error && data) return data;
    }
    const current = getLocal(STORAGE_KEYS.TRANSACTIONS, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TRANSACTIONS"]);
    const updated = current.map((t)=>t.id === id ? {
            ...t,
            payment_status
        } : t);
    setLocal(STORAGE_KEYS.TRANSACTIONS, updated);
    return updated.find((t)=>t.id === id) || null;
}
async function getExpenses() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('expenses').select('*').order('expense_date', {
            ascending: false
        });
        if (!error && data) return data;
    }
    return getLocal(STORAGE_KEYS.EXPENSES, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_EXPENSES"]);
}
async function createExpense(expense) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('expenses').insert([
            expense
        ]).select().single();
        if (!error && data) return data;
    }
    const newExpense = {
        ...expense,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString()
    };
    const current = getLocal(STORAGE_KEYS.EXPENSES, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_EXPENSES"]);
    setLocal(STORAGE_KEYS.EXPENSES, [
        newExpense,
        ...current
    ]);
    return newExpense;
}
async function deleteExpense(id) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupabaseConfigured"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"]) {
        const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from('expenses').delete().eq('id', id);
        if (!error) return;
    }
    const current = getLocal(STORAGE_KEYS.EXPENSES, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_EXPENSES"]);
    setLocal(STORAGE_KEYS.EXPENSES, current.filter((e)=>e.id !== id));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/format.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatDate",
    ()=>formatDate,
    "formatDateTime",
    ()=>formatDateTime,
    "formatRupiah",
    ()=>formatRupiah,
    "generateInvoiceNumber",
    ()=>generateInvoiceNumber
]);
function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(date);
}
function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}
function generateInvoiceNumber() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = String(Math.floor(100 + Math.random() * 900));
    return `INV-${y}${m}${d}-${rand}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/mock-data.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INITIAL_EXPENSES",
    ()=>INITIAL_EXPENSES,
    "INITIAL_PRODUCTS",
    ()=>INITIAL_PRODUCTS,
    "INITIAL_TRANSACTIONS",
    ()=>INITIAL_TRANSACTIONS
]);
const now = Date.now();
const hour = 3600 * 1000;
const day = 24 * hour;
const INITIAL_PRODUCTS = [
    {
        id: '11111111-1111-1111-1111-111111111101',
        name: 'Topi Baseball Polos Twill',
        category: 'Baseball Cap',
        color: 'Hitam',
        grade: 'A',
        cost_price: 18000,
        retail_price: 45000,
        wholesale_price: 32000,
        stock: 48,
        created_at: new Date(now - 10 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111102',
        name: 'Topi Baseball Polos Twill',
        category: 'Baseball Cap',
        color: 'Hitam',
        grade: 'B',
        cost_price: 14000,
        retail_price: 35000,
        wholesale_price: 25000,
        stock: 3,
        created_at: new Date(now - 10 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111103',
        name: 'Topi Baseball Polos Twill',
        category: 'Baseball Cap',
        color: 'Navy',
        grade: 'A',
        cost_price: 18000,
        retail_price: 45000,
        wholesale_price: 32000,
        stock: 32,
        created_at: new Date(now - 9 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111104',
        name: 'Snapback Hip-Hop Classic',
        category: 'Snapback',
        color: 'Hitam/Merah',
        grade: 'A',
        cost_price: 28000,
        retail_price: 75000,
        wholesale_price: 52000,
        stock: 25,
        created_at: new Date(now - 8 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111105',
        name: 'Snapback Hip-Hop Classic',
        category: 'Snapback',
        color: 'Abu-abu',
        grade: 'C',
        cost_price: 16000,
        retail_price: 40000,
        wholesale_price: 28000,
        stock: 4,
        created_at: new Date(now - 8 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111106',
        name: 'Bucket Hat Kanvas Outdoor',
        category: 'Bucket Hat',
        color: 'Olive',
        grade: 'A',
        cost_price: 22000,
        retail_price: 55000,
        wholesale_price: 38000,
        stock: 40,
        created_at: new Date(now - 7 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111107',
        name: 'Bucket Hat Kanvas Outdoor',
        category: 'Bucket Hat',
        color: 'Krem',
        grade: 'B',
        cost_price: 17000,
        retail_price: 42000,
        wholesale_price: 30000,
        stock: 18,
        created_at: new Date(now - 7 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111108',
        name: 'Trucker Jaring Retro',
        category: 'Trucker',
        color: 'Biru Putih',
        grade: 'A',
        cost_price: 15000,
        retail_price: 38000,
        wholesale_price: 26000,
        stock: 60,
        created_at: new Date(now - 6 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111109',
        name: 'Trucker Jaring Retro',
        category: 'Trucker',
        color: 'Hitam Putih',
        grade: 'D',
        cost_price: 9000,
        retail_price: 22000,
        wholesale_price: 16000,
        stock: 2,
        created_at: new Date(now - 6 * day).toISOString()
    },
    {
        id: '11111111-1111-1111-1111-111111111110',
        name: 'Beanie Rajut Hangat',
        category: 'Beanie',
        color: 'Maroon',
        grade: 'A',
        cost_price: 16000,
        retail_price: 40000,
        wholesale_price: 28000,
        stock: 28,
        created_at: new Date(now - 5 * day).toISOString()
    }
];
const INITIAL_TRANSACTIONS = [
    {
        id: '22222222-2222-2222-2222-222222222201',
        invoice_number: 'INV-20261210-001',
        customer_name: 'Budi Santoso',
        customer_type: 'eceran',
        channel: 'Offline',
        subtotal: 120000,
        discount: 0,
        admin_fee: 0,
        total_amount: 120000,
        net_profit: 74000,
        payment_status: 'LUNAS',
        created_at: new Date(now - 2 * hour).toISOString(),
        items: [
            {
                product_id: '11111111-1111-1111-1111-111111111101',
                product_name: 'Topi Baseball Polos Twill (Hitam)',
                grade: 'A',
                qty: 1,
                unit_price: 45000,
                cost_price: 18000,
                subtotal: 45000
            },
            {
                product_id: '11111111-1111-1111-1111-111111111104',
                product_name: 'Snapback Hip-Hop Classic (Hitam/Merah)',
                grade: 'A',
                qty: 1,
                unit_price: 75000,
                cost_price: 28000,
                subtotal: 75000
            }
        ]
    },
    {
        id: '22222222-2222-2222-2222-222222222202',
        invoice_number: 'INV-20261210-002',
        customer_name: 'Toko Distro Jaya',
        customer_type: 'grosir',
        channel: 'WhatsApp',
        subtotal: 960000,
        discount: 40000,
        admin_fee: 0,
        total_amount: 920000,
        net_profit: 380000,
        payment_status: 'LUNAS',
        created_at: new Date(now - 5 * hour).toISOString(),
        items: [
            {
                product_id: '11111111-1111-1111-1111-111111111101',
                product_name: 'Topi Baseball Polos Twill (Hitam)',
                grade: 'A',
                qty: 30,
                unit_price: 32000,
                cost_price: 18000,
                subtotal: 960000
            }
        ]
    },
    {
        id: '22222222-2222-2222-2222-222222222203',
        invoice_number: 'INV-20261209-003',
        customer_name: 'Siti Aminah',
        customer_type: 'eceran',
        channel: 'Shopee',
        subtotal: 110000,
        discount: 5000,
        admin_fee: 6600,
        total_amount: 105000,
        net_profit: 54400,
        payment_status: 'LUNAS',
        created_at: new Date(now - 1 * day).toISOString(),
        items: [
            {
                product_id: '11111111-1111-1111-1111-111111111106',
                product_name: 'Bucket Hat Kanvas Outdoor (Olive)',
                grade: 'A',
                qty: 2,
                unit_price: 55000,
                cost_price: 22000,
                subtotal: 110000
            }
        ]
    },
    {
        id: '22222222-2222-2222-2222-222222222204',
        invoice_number: 'INV-20261208-004',
        customer_name: 'Reseller Bandung',
        customer_type: 'grosir',
        channel: 'WhatsApp',
        subtotal: 520000,
        discount: 0,
        admin_fee: 0,
        total_amount: 520000,
        net_profit: 240000,
        payment_status: 'DP',
        created_at: new Date(now - 2 * day).toISOString(),
        items: [
            {
                product_id: '11111111-1111-1111-1111-111111111104',
                product_name: 'Snapback Hip-Hop Classic (Hitam/Merah)',
                grade: 'A',
                qty: 10,
                unit_price: 52000,
                cost_price: 28000,
                subtotal: 520000
            }
        ]
    },
    {
        id: '22222222-2222-2222-2222-222222222205',
        invoice_number: 'INV-20261205-005',
        customer_name: 'Andi Pratama',
        customer_type: 'eceran',
        channel: 'TikTok Shop',
        subtotal: 75000,
        discount: 0,
        admin_fee: 4500,
        total_amount: 75000,
        net_profit: 42500,
        payment_status: 'LUNAS',
        created_at: new Date(now - 5 * day).toISOString(),
        items: [
            {
                product_id: '11111111-1111-1111-1111-111111111104',
                product_name: 'Snapback Hip-Hop Classic (Hitam/Merah)',
                grade: 'A',
                qty: 1,
                unit_price: 75000,
                cost_price: 28000,
                subtotal: 75000
            }
        ]
    }
];
const INITIAL_EXPENSES = [
    {
        id: '33333333-3333-3333-3333-333333333301',
        title: 'Kardus Packing Topi 20x20x12 (100 pcs)',
        category: 'Kardus Packing',
        amount: 185000,
        notes: 'Supplier langganan',
        expense_date: new Date(now - 1 * day).toISOString().split('T')[0],
        created_at: new Date(now - 1 * day).toISOString()
    },
    {
        id: '33333333-3333-3333-3333-333333333302',
        title: 'Jasa Bordir Logo Custom 50 pcs',
        category: 'Bordir/Sablon',
        amount: 250000,
        notes: 'Orderan batch Desember',
        expense_date: new Date(now - 3 * day).toISOString().split('T')[0],
        created_at: new Date(now - 3 * day).toISOString()
    },
    {
        id: '33333333-3333-3333-3333-333333333303',
        title: 'Iklan Shopee & TikTok Ads',
        category: 'Iklan',
        amount: 150000,
        notes: 'Top up saldo iklan mingguan',
        expense_date: new Date(now - 4 * day).toISOString().split('T')[0],
        created_at: new Date(now - 4 * day).toISOString()
    },
    {
        id: '33333333-3333-3333-3333-333333333304',
        title: 'Lakban Bening & Bubble Wrap',
        category: 'Lakban & Perlengkapan',
        amount: 65000,
        notes: 'Stok gudang',
        expense_date: new Date(now - 6 * day).toISOString().split('T')[0],
        created_at: new Date(now - 6 * day).toISOString()
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1_t05-c8th8zf._.js.map