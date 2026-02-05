module.exports = [
"[project]/components/ChatInput.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChatInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function ChatInput({ onSend, onFiles }) {
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-card",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    className: "min-h-[96px] w-full resize-none rounded-xl border border-ink/10 bg-transparent p-3 text-sm outline-none focus:border-ink/40",
                    placeholder: "Tulis apa saja... contoh: kopi 25k, gaji 6jt, budget makan 1.5jt",
                    value: value,
                    onChange: (event)=>setValue(event.target.value)
                }, void 0, false, {
                    fileName: "[project]/components/ChatInput.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "cursor-pointer rounded-full border border-ink/10 bg-fog px-4 py-2 text-xs font-semibold",
                                    children: [
                                        "Upload",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "hidden",
                                            type: "file",
                                            accept: "image/*,.pdf",
                                            multiple: true,
                                            onChange: (event)=>{
                                                if (event.target.files) onFiles(event.target.files);
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/ChatInput.tsx",
                                            lineNumber: 26,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ChatInput.tsx",
                                    lineNumber: 24,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs text-ink/60",
                                    children: "Foto struk, screenshot, PDF"
                                }, void 0, false, {
                                    fileName: "[project]/components/ChatInput.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ChatInput.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "rounded-full bg-ink px-6 py-2 text-sm font-semibold text-white",
                            onClick: ()=>{
                                if (!value.trim()) return;
                                onSend(value);
                                setValue("");
                            },
                            type: "button",
                            children: "Kirim"
                        }, void 0, false, {
                            fileName: "[project]/components/ChatInput.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ChatInput.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ChatInput.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ChatInput.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORY_DEFAULTS",
    ()=>CATEGORY_DEFAULTS,
    "CATEGORY_RULES",
    ()=>CATEGORY_RULES,
    "detectCategory",
    ()=>detectCategory,
    "detectMerchant",
    ()=>detectMerchant,
    "detectType",
    ()=>detectType,
    "extractAmount",
    ()=>extractAmount,
    "formatRupiah",
    ()=>formatRupiah,
    "normalizeText",
    ()=>normalizeText,
    "nowISO",
    ()=>nowISO,
    "summarizeDay",
    ()=>summarizeDay
]);
const CATEGORY_DEFAULTS = [
    "Makanan",
    "Transport",
    "Hiburan",
    "Belanja",
    "Tagihan",
    "Gaji",
    "Lainnya"
];
const CATEGORY_RULES = {
    kopi: "Makanan",
    cafe: "Makanan",
    makan: "Makanan",
    sarapan: "Makanan",
    makanam: "Makanan",
    bensin: "Transport",
    parkir: "Transport",
    grab: "Transport",
    gojek: "Transport",
    netflix: "Hiburan",
    spotify: "Hiburan",
    listrik: "Tagihan",
    token: "Tagihan",
    pulsa: "Tagihan",
    gaji: "Gaji",
    salary: "Gaji",
    bonus: "Gaji"
};
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);
}
function nowISO() {
    return new Date().toISOString();
}
function normalizeText(text) {
    return text.toLowerCase().trim();
}
function detectCategory(input) {
    const lower = normalizeText(input);
    const match = Object.keys(CATEGORY_RULES).find((key)=>lower.includes(key));
    return match ? CATEGORY_RULES[match] : "Lainnya";
}
function detectType(input) {
    const lower = normalizeText(input);
    if (lower.includes("gaji") || lower.includes("salary") || lower.includes("bonus")) {
        return "income";
    }
    if (lower.includes("refund") || lower.includes("reimb") || lower.includes("cashback")) {
        return "income";
    }
    return "expense";
}
function extractAmount(input) {
    const cleaned = normalizeText(input).replace(/rp|idr/g, "").replace(/\./g, "").replace(/\s+/g, " ");
    const match = cleaned.match(/(\d+[\d,.]*)(\s?jt|\s?juta|\s?k|\s?rb)?/i);
    if (!match) return 0;
    const raw = match[1].replace(/,/g, ".");
    let value = Number(raw);
    const unit = match[2]?.trim();
    if (unit?.startsWith("jt") || unit?.startsWith("juta")) {
        value *= 1_000_000;
    } else if (unit?.startsWith("k") || unit?.startsWith("rb")) {
        value *= 1_000;
    }
    return Math.round(value);
}
function detectMerchant(input) {
    const lower = normalizeText(input);
    if (lower.includes("kopi")) return "Kedai Kopi";
    if (lower.includes("bensin")) return "SPBU";
    if (lower.includes("gaji")) return "Perusahaan";
    if (lower.includes("netflix")) return "Netflix";
    return "Umum";
}
function summarizeDay(transactions) {
    return transactions.reduce((total, item)=>{
        return item.type === "expense" ? total + item.amount : total - item.amount;
    }, 0);
}
}),
"[project]/components/ChatMessage.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChatMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function ChatMessage({ message }) {
    const isUser = message.role === "user";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex ${isUser ? "justify-end" : "justify-start"}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `max-w-[88%] rounded-2xl px-4 py-3 text-sm shadow-soft ${isUser ? "bg-ink text-white" : "bg-white/90 text-ink"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "whitespace-pre-wrap",
                    children: message.content
                }, void 0, false, {
                    fileName: "[project]/components/ChatMessage.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                message.meta?.transactions && message.meta.transactions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-3 space-y-2 text-xs",
                    children: message.meta.transactions.map((tx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-ink/10 bg-fog px-3 py-2 text-ink",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-semibold",
                                    children: [
                                        tx.type === "expense" ? "Expense" : "Income",
                                        " • ",
                                        tx.category
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ChatMessage.tsx",
                                    lineNumber: 22,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatRupiah"])(tx.amount),
                                        " • ",
                                        new Date(tx.date).toLocaleDateString("id-ID")
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ChatMessage.tsx",
                                    lineNumber: 25,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-ink/60",
                                    children: tx.merchant
                                }, void 0, false, {
                                    fileName: "[project]/components/ChatMessage.tsx",
                                    lineNumber: 28,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 flex gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "rounded-full border border-ink/10 px-3 py-1 text-[11px]",
                                            children: "Edit"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ChatMessage.tsx",
                                            lineNumber: 30,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "rounded-full border border-ink/10 px-3 py-1 text-[11px]",
                                            children: "Undo"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ChatMessage.tsx",
                                            lineNumber: 33,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ChatMessage.tsx",
                                    lineNumber: 29,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, tx.id, true, {
                            fileName: "[project]/components/ChatMessage.tsx",
                            lineNumber: 18,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/ChatMessage.tsx",
                    lineNumber: 16,
                    columnNumber: 11
                }, this),
                message.meta?.warning && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-2 rounded-lg bg-yellow-100 px-3 py-2 text-xs text-ink",
                    children: message.meta.warning
                }, void 0, false, {
                    fileName: "[project]/components/ChatMessage.tsx",
                    lineNumber: 42,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ChatMessage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ChatMessage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/mock-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockBudgets",
    ()=>mockBudgets,
    "mockTransactions",
    ()=>mockTransactions
]);
const mockTransactions = [
    {
        id: "tx_1",
        type: "expense",
        amount: 25000,
        category: "Makanan",
        date: new Date().toISOString(),
        merchant: "Kedai Kopi",
        source: "chat",
        raw_input: "kopi 25k",
        confidence_score: 0.9
    },
    {
        id: "tx_2",
        type: "expense",
        amount: 80000,
        category: "Transport",
        date: new Date().toISOString(),
        merchant: "SPBU",
        source: "image",
        raw_input: "bensin 80k",
        confidence_score: 0.82
    },
    {
        id: "tx_3",
        type: "income",
        amount: 6500000,
        category: "Gaji",
        date: new Date().toISOString(),
        merchant: "Perusahaan",
        source: "chat",
        raw_input: "gaji januari 6.5jt",
        confidence_score: 0.92
    }
];
const mockBudgets = [
    {
        id: "budget_1",
        category: "Makanan",
        limit: 1500000,
        spent: 780000,
        period: "monthly"
    },
    {
        id: "budget_2",
        category: "Hiburan",
        limit: 300000,
        spent: 240000,
        period: "monthly"
    }
];
}),
"[project]/lib/parser.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyCorrection",
    ()=>applyCorrection,
    "parseInput",
    ()=>parseInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
let counter = 1;
function parseInput(raw) {
    const chunks = raw.split(",").map((item)=>item.trim()).filter(Boolean);
    return chunks.map((chunk)=>{
        const amount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractAmount"])(chunk);
        const type = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["detectType"])(chunk);
        const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["detectCategory"])(chunk);
        const merchant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["detectMerchant"])(chunk);
        return {
            id: `tx_${Date.now()}_${counter++}`,
            type,
            amount: amount || 0,
            category,
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nowISO"])(),
            merchant,
            source: "chat",
            raw_input: chunk,
            confidence_score: amount ? 0.86 : 0.45
        };
    });
}
function applyCorrection(transactions, correction) {
    const lower = correction.toLowerCase();
    if (lower.includes("hapus transaksi terakhir")) {
        return transactions.slice(0, -1);
    }
    if (lower.includes("undo")) {
        return transactions.slice(0, -1);
    }
    const amount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractAmount"])(correction);
    if (amount > 0) {
        const last = transactions[transactions.length - 1];
        if (last) {
            last.amount = amount;
            last.confidence_score = 0.9;
        }
    }
    return [
        ...transactions
    ];
}
}),
"[project]/lib/budget.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyBudgetInput",
    ()=>applyBudgetInput,
    "getBudgetStatus",
    ()=>getBudgetStatus
]);
function getBudgetStatus(budget) {
    const ratio = budget.spent / budget.limit;
    if (ratio >= 1) return {
        label: "Melebihi",
        color: "bg-coral"
    };
    if (ratio >= 0.9) return {
        label: "Hampir habis",
        color: "bg-orange-400"
    };
    if (ratio >= 0.7) return {
        label: "Waspada",
        color: "bg-yellow-300"
    };
    return {
        label: "Aman",
        color: "bg-lime"
    };
}
function applyBudgetInput(input, budgets) {
    const match = input.match(/budget\s+(\w+)\s+(\d+[\d,.]*)\s*(jt|juta|k|rb)?/i);
    if (!match) return budgets;
    const category = match[1];
    let value = Number(match[2].replace(/,/g, "."));
    const unit = match[3];
    if (unit === "jt" || unit === "juta") value *= 1_000_000;
    if (unit === "k" || unit === "rb") value *= 1_000;
    const existing = budgets.find((item)=>item.category.toLowerCase() === category.toLowerCase());
    if (existing) {
        existing.limit = value;
        return [
            ...budgets
        ];
    }
    return [
        ...budgets,
        {
            id: `budget_${Date.now()}`,
            category: category[0].toUpperCase() + category.slice(1),
            limit: value,
            spent: 0,
            period: "monthly"
        }
    ];
}
}),
"[project]/lib/services/llm.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "detectIntent",
    ()=>detectIntent
]);
async function detectIntent(input) {
    const lower = input.toLowerCase();
    if (lower.includes("budget") || lower.includes("limit")) return "budget";
    if (lower.includes("hapus") || lower.includes("undo") || lower.includes("harusnya")) return "correction";
    if (lower.includes("berapa") || lower.includes("paling") || lower.includes("bandingin")) return "query";
    return "parse";
}
}),
"[project]/lib/services/ocr.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "runOCR",
    ()=>runOCR
]);
async function runOCR(file) {
    const filename = file.name.toLowerCase();
    if (filename.includes("tokped")) {
        return {
            text: "Tokopedia - Total 85.000",
            merchant: "Tokopedia",
            total: 85000,
            date: new Date().toISOString()
        };
    }
    return {
        text: "Struk belanja - Total 45.000",
        merchant: "Merchant",
        total: 45000,
        date: new Date().toISOString()
    };
}
}),
"[project]/lib/memory.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getLastCategory",
    ()=>getLastCategory,
    "learnFromTransaction",
    ()=>learnFromTransaction,
    "suggestCategoryFromMerchant",
    ()=>suggestCategoryFromMerchant
]);
const merchantMemory = new Map();
const categoryMemory = new Map();
function learnFromTransaction(tx) {
    if (tx.merchant) {
        merchantMemory.set(tx.merchant.toLowerCase(), tx.category);
    }
    categoryMemory.set("last", tx.category);
}
function suggestCategoryFromMerchant(merchant) {
    return merchantMemory.get(merchant.toLowerCase());
}
function getLastCategory() {
    return categoryMemory.get("last");
}
}),
"[project]/app/chat/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChatPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ChatInput.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatMessage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ChatMessage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$parser$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/parser.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$budget$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/budget.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$services$2f$llm$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/services/llm.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$services$2f$ocr$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/services/ocr.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$memory$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/memory.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
function ChatPage() {
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: "hello",
            role: "assistant",
            content: "Hai! Tulis apa saja. Aku akan catat otomatis."
        }
    ]);
    const [transactions, setTransactions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockTransactions"]);
    const [budgets, setBudgets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockBudgets"]);
    const pushMessage = (message)=>{
        setMessages((prev)=>[
                ...prev,
                message
            ]);
    };
    const handleSend = async (value)=>{
        const intent = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$services$2f$llm$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["detectIntent"])(value);
        const userMessage = {
            id: `user_${Date.now()}`,
            role: "user",
            content: value
        };
        pushMessage(userMessage);
        if (intent === "budget") {
            const nextBudgets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$budget$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyBudgetInput"])(value, budgets);
            setBudgets(nextBudgets);
            pushMessage({
                id: `assistant_${Date.now()}`,
                role: "assistant",
                content: "Siap, budget sudah disimpan. Kalau mau revisi tinggal tulis lagi.",
                meta: {
                    intent
                }
            });
            return;
        }
        if (intent === "correction") {
            const nextTransactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$parser$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyCorrection"])([
                ...transactions
            ], value);
            setTransactions(nextTransactions);
            pushMessage({
                id: `assistant_${Date.now()}`,
                role: "assistant",
                content: "Sudah aku perbaiki. Kalau masih kurang pas, bilang ya.",
                meta: {
                    intent
                }
            });
            return;
        }
        if (intent === "query") {
            pushMessage({
                id: `assistant_${Date.now()}`,
                role: "assistant",
                content: "Bulan ini yang paling boros: Makanan (Rp1.020.000).",
                meta: {
                    intent
                }
            });
            return;
        }
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$parser$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseInput"])(value);
        parsed.forEach((tx)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$memory$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["learnFromTransaction"])(tx));
        setTransactions((prev)=>[
                ...prev,
                ...parsed
            ]);
        pushMessage({
            id: `assistant_${Date.now()}`,
            role: "assistant",
            content: "Oke, aku catat ini ya.",
            meta: {
                intent,
                transactions: parsed,
                warning: parsed.some((tx)=>tx.amount === 0) ? "Hmm, aku kurang yakin jumlahnya. Mau dicek?" : undefined
            }
        });
    };
    const handleFiles = async (files)=>{
        const list = Array.from(files);
        const results = await Promise.all(list.map((file)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$services$2f$ocr$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["runOCR"])(file)));
        const newTransactions = results.map((result, index)=>{
            const source = list[index].name.toLowerCase().endsWith(".pdf") ? "pdf" : "image";
            return {
                id: `tx_${Date.now()}_${index}`,
                type: "expense",
                amount: result.total ?? 0,
                category: "Belanja",
                date: result.date ?? new Date().toISOString(),
                merchant: result.merchant ?? "Merchant",
                source,
                raw_input: result.text,
                confidence_score: result.total ? 0.78 : 0.5
            };
        });
        setTransactions((prev)=>[
                ...prev,
                ...newTransactions
            ]);
        pushMessage({
            id: `assistant_${Date.now()}`,
            role: "assistant",
            content: `Aku menemukan ${newTransactions.length} transaksi dari dokumen.`,
            meta: {
                transactions: newTransactions
            }
        });
        if (newTransactions.length > 1) {
            pushMessage({
                id: `assistant_${Date.now()}_bulk`,
                role: "assistant",
                content: "Aku cek duplikasi sekali saja. Kalau ada yang double, tinggal tulis 'hapus transaksi terakhir'."
            });
        }
    };
    const quickStats = transactions.slice(-3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-6 lg:grid-cols-[2fr_1fr]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold",
                                        children: "Chat Finance"
                                    }, void 0, false, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-ink/60",
                                        children: "Natural language, tanpa form"
                                    }, void 0, false, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full bg-lime px-3 py-1 text-xs font-semibold",
                                children: "Online"
                            }, void 0, false, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 138,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/chat/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-2 scrollbar-hide",
                        children: messages.map((message)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatMessage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                message: message
                            }, message.id, false, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 142,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/chat/page.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ChatInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            onSend: handleSend,
                            onFiles: handleFiles
                        }, void 0, false, {
                            fileName: "[project]/app/chat/page.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/chat/page.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/chat/page.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl bg-white/90 p-5 shadow-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold",
                                children: "Terakhir dicatat"
                            }, void 0, false, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 space-y-3 text-sm",
                                children: quickStats.map((tx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-semibold",
                                                        children: tx.category
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/chat/page.tsx",
                                                        lineNumber: 157,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-ink/60",
                                                        children: tx.merchant
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/chat/page.tsx",
                                                        lineNumber: 158,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/chat/page.tsx",
                                                lineNumber: 156,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-semibold",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatRupiah"])(tx.amount)
                                            }, void 0, false, {
                                                fileName: "[project]/app/chat/page.tsx",
                                                lineNumber: 160,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, tx.id, true, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 153,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/chat/page.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl bg-ink p-5 text-white shadow-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs uppercase text-white/70",
                                children: "Shortcut"
                            }, void 0, false, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-3 space-y-2 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: '"kopi 25k"'
                                    }, void 0, false, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 168,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: '"budget makan 1.5jt"'
                                    }, void 0, false, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: '"yang tadi harusnya 30k"'
                                    }, void 0, false, {
                                        fileName: "[project]/app/chat/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/chat/page.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/chat/page.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/chat/page.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/chat/page.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=_f37669f0._.js.map