(() => {
  'use strict';

  const STORAGE_KEY = 'flowledger_data_v1';
  const THEME_KEY = 'flowledger_theme_v1';
  const PRIVACY_KEY = 'flowledger_privacy_v1';
  const GIST_CFG_KEY = 'flowledger_gist_cfg_v1';

  const KIND_META = {
    cash: { label: '現金', icon: '💵', color: '#10b981' },
    bank: { label: '銀行', icon: '🏦', color: '#3b82f6' },
    epay: { label: '行動支付', icon: '📱', color: '#06b6d4' },
    card: { label: '信用卡', icon: '💳', color: '#8b5cf6' },
  };

  const BASE_CATEGORIES = {
    expense: [
      { id: 'food', name: '飲食餐飲', icon: '🍽️', color: '#f97316' },
      { id: 'housing', name: '居家房租', icon: '🏠', color: '#3b82f6' },
      { id: 'transport', name: '交通通勤', icon: '🚇', color: '#06b6d4' },
      { id: 'shopping', name: '購物消費', icon: '🛍️', color: '#ec4899' },
      { id: 'entertainment', name: '娛樂休閒', icon: '🎬', color: '#8b5cf6' },
      { id: 'education', name: '學習進修', icon: '📚', color: '#14b8a6' },
      { id: 'medical', name: '醫療保健', icon: '🩺', color: '#ef4444' },
      { id: 'other_expense', name: '其他支出', icon: '📦', color: '#64748b' },
    ],
    income: [
      { id: 'salary', name: '薪資收入', icon: '💼', color: '#10b981' },
      { id: 'bonus', name: '獎金津貼', icon: '🎁', color: '#22c55e' },
      { id: 'investment', name: '投資配息', icon: '📈', color: '#0ea5e9' },
      { id: 'freelance', name: '接案兼職', icon: '💻', color: '#6366f1' },
      { id: 'other_income', name: '其他收入', icon: '✨', color: '#84cc16' },
    ],
  };

  function getCategories(type) {
    const base = BASE_CATEGORIES[type] || [];
    const custom = (data && data.customCategories && data.customCategories[type]) || [];
    return [...base, ...custom];
  }

  function getCategoryMeta(id) {
    if (id === 'transfer') return { id: 'transfer', name: '帳戶轉帳', icon: '🔁', color: '#4f46e5' };
    const all = [...getCategories('expense'), ...getCategories('income')];
    return all.find((c) => c.id === id) || { id, name: id, icon: '📌', color: '#64748b' };
  }

  const DEFAULT_DATA = {
    version: '2.0',
    currency: 'NT$',
    accounts: [
      { id: 'cash', name: '現金錢包', kind: 'cash', icon: '💵', initialBalance: 4500, color: '#10b981' },
      { id: 'bank', name: '銀行活存', kind: 'bank', icon: '🏦', initialBalance: 65000, color: '#3b82f6' },
      { id: 'epay', name: '行動支付 / 悠遊卡', kind: 'epay', icon: '📱', initialBalance: 3000, color: '#06b6d4' },
      { id: 'card', name: '主力信用卡', kind: 'card', icon: '💳', initialBalance: 0, billingDay: 15, color: '#8b5cf6' },
    ],
    budgets: {
      food: 9500,
      transport: 2500,
      housing: 13000,
      shopping: 5000,
      entertainment: 3500,
      medical: 1500,
      education: 2500,
      other_expense: 2000,
    },
    presets: [
      { id: 'pre_coffee', label: '精品咖啡', icon: '☕', type: 'expense', amount: 85, category: 'food', accountId: 'epay', note: '日常咖啡' },
      { id: 'pre_lunch', label: '上班午餐', icon: '🍱', type: 'expense', amount: 120, category: 'food', accountId: 'cash', note: '午餐便當' },
      { id: 'pre_mrt', label: '捷運通勤', icon: '🚇', type: 'expense', amount: 40, category: 'transport', accountId: 'epay', note: '捷運交通費' },
      { id: 'pre_cvs', label: '超商採買', icon: '🏪', type: 'expense', amount: 100, category: 'food', accountId: 'epay', note: '超商飲料零食' },
      { id: 'pre_gas', label: '機車加油', icon: '⛽', type: 'expense', amount: 150, category: 'transport', accountId: 'card', note: '加油站加油' },
    ],
    recurring: [
      { id: 'rec_salary', name: '每月薪資', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', day: 5, note: '月薪入帳' },
      { id: 'rec_rent', name: '每月房租', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', day: 6, note: '當月房租' },
      { id: 'rec_tpass', name: 'TPASS 通勤月票', type: 'expense', amount: 1200, category: 'transport', accountId: 'card', day: 2, note: 'TPASS 通勤月票' },
      { id: 'rec_sub', name: '串流與雲端訂閱', type: 'expense', amount: 390, category: 'entertainment', accountId: 'card', day: 20, note: '串流與雲端月費' },
    ],
    transactions: [
      { id: 'tx_202607_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-07-05', note: '七月份薪資' },
      { id: 'tx_202607_02', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-07-06', note: '房租與管理費' },
      { id: 'tx_202607_03', type: 'expense', amount: 8600, category: 'food', accountId: 'cash', date: '2026-07-18', note: '七月日常餐飲與聚餐' },
      { id: 'tx_202607_04', type: 'expense', amount: 2100, category: 'transport', accountId: 'epay', date: '2026-07-20', note: '通勤月票與計程車' },
      { id: 'tx_202607_05', type: 'expense', amount: 4200, category: 'shopping', accountId: 'card', date: '2026-07-25', note: '夏季服飾與日用品' },
      { id: 'tx_202607_06', type: 'transfer', amount: 4200, category: 'transfer', accountId: 'bank', toAccountId: 'card', date: '2026-07-30', note: '繳七月信用卡費' },

      { id: 'tx_202608_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-08-05', note: '八月份薪資' },
      { id: 'tx_202608_02', type: 'income', amount: 3200, category: 'investment', accountId: 'bank', date: '2026-08-15', note: 'ETF 現金股利' },
      { id: 'tx_202608_03', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-08-06', note: '房租與管理費' },
      { id: 'tx_202608_04', type: 'expense', amount: 9200, category: 'food', accountId: 'cash', date: '2026-08-19', note: '八月日常飲食與父親節聚餐' },
      { id: 'tx_202608_05', type: 'expense', amount: 3100, category: 'entertainment', accountId: 'card', date: '2026-08-22', note: '電影、展覽與串流訂閱' },
      { id: 'tx_202608_06', type: 'expense', amount: 1950, category: 'transport', accountId: 'epay', date: '2026-08-26', note: '通勤與高鐵票' },
      { id: 'tx_202608_07', type: 'transfer', amount: 3100, category: 'transfer', accountId: 'bank', toAccountId: 'card', date: '2026-08-30', note: '繳八月信用卡費' },

      { id: 'tx_202609_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-09-05', note: '九月份薪資' },
      { id: 'tx_202609_02', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-09-06', note: '房租與水電費' },
      { id: 'tx_202609_03', type: 'expense', amount: 8400, category: 'food', accountId: 'cash', date: '2026-09-16', note: '九月飲食與中秋烤肉' },
      { id: 'tx_202609_04', type: 'expense', amount: 2400, category: 'education', accountId: 'card', date: '2026-09-21', note: '線上課程與技術書籍' },
      { id: 'tx_202609_05', type: 'expense', amount: 2200, category: 'transport', accountId: 'epay', date: '2026-09-24', note: '通勤與油錢' },
      { id: 'tx_202609_06', type: 'transfer', amount: 2400, category: 'transfer', accountId: 'bank', toAccountId: 'card', date: '2026-09-30', note: '繳九月信用卡費' },

      { id: 'tx_202610_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-10-05', note: '十月份薪資（調薪）' },
      { id: 'tx_202610_02', type: 'income', amount: 6000, category: 'freelance', accountId: 'bank', date: '2026-10-20', note: '週末接案設計費' },
      { id: 'tx_202610_03', type: 'expense', amount: 12200, category: 'housing', accountId: 'bank', date: '2026-10-06', note: '房租與電費' },
      { id: 'tx_202610_04', type: 'expense', amount: 8900, category: 'food', accountId: 'cash', date: '2026-10-15', note: '十月餐飲與咖啡' },
      { id: 'tx_202610_05', type: 'expense', amount: 5600, category: 'shopping', accountId: 'card', date: '2026-10-24', note: '秋季外套與球鞋' },
      { id: 'tx_202610_06', type: 'expense', amount: 1800, category: 'transport', accountId: 'epay', date: '2026-10-27', note: '通勤與交通費' },
      { id: 'tx_202610_07', type: 'transfer', amount: 5600, category: 'transfer', accountId: 'bank', toAccountId: 'card', date: '2026-10-30', note: '繳十月信用卡費' },

      { id: 'tx_202611_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-11-05', note: '十一月份薪資' },
      { id: 'tx_202611_02', type: 'income', amount: 2800, category: 'investment', accountId: 'bank', date: '2026-11-18', note: '季度配息' },
      { id: 'tx_202611_03', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-11-06', note: '房租與網路費' },
      { id: 'tx_202611_04', type: 'expense', amount: 9100, category: 'food', accountId: 'cash', date: '2026-11-14', note: '十一月日常飲食' },
      { id: 'tx_202611_05', type: 'expense', amount: 6400, category: 'shopping', accountId: 'card', date: '2026-11-11', note: '雙十一 3C 配件與生活用品' },
      { id: 'tx_202611_06', type: 'expense', amount: 2650, category: 'entertainment', accountId: 'card', date: '2026-11-23', note: '演唱會門票與遊戲' },
      { id: 'tx_202611_07', type: 'expense', amount: 2050, category: 'transport', accountId: 'epay', date: '2026-11-28', note: '捷運月票與計程車' },
      { id: 'tx_202611_08', type: 'transfer', amount: 9050, category: 'transfer', accountId: 'bank', toAccountId: 'card', date: '2026-11-30', note: '繳十一月信用卡費' },

      { id: 'tx_202612_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-12-05', note: '十二月份薪資' },
      { id: 'tx_202612_02', type: 'income', amount: 8500, category: 'bonus', accountId: 'bank', date: '2026-12-20', note: '年度績效小獎金' },
      { id: 'tx_202612_03', type: 'transfer', amount: 10000, category: 'transfer', accountId: 'bank', toAccountId: 'cash', date: '2026-12-05', note: 'ATM 提領生活現金' },
      { id: 'tx_202612_04', type: 'transfer', amount: 5000, category: 'transfer', accountId: 'bank', toAccountId: 'epay', date: '2026-12-05', note: '儲值行動支付餘額' },
      { id: 'tx_202612_05', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-12-06', note: '十二月房租' },
      { id: 'tx_202612_06', type: 'expense', amount: 890, category: 'housing', accountId: 'bank', date: '2026-12-10', note: '水電與寬頻網路費' },
      { id: 'tx_202612_07', type: 'expense', amount: 1200, category: 'transport', accountId: 'card', date: '2026-12-02', note: 'TPASS 通勤月票' },
      { id: 'tx_202612_08', type: 'expense', amount: 1450, category: 'food', accountId: 'cash', date: '2026-12-04', note: '首週超市採買與午晚餐' },
      { id: 'tx_202612_09', type: 'expense', amount: 1850, category: 'food', accountId: 'epay', date: '2026-12-09', note: '同事聚餐火鍋' },
      { id: 'tx_202612_10', type: 'expense', amount: 1680, category: 'education', accountId: 'card', date: '2026-12-12', note: '購買程式設計與理財書籍' },
      { id: 'tx_202612_11', type: 'expense', amount: 2100, category: 'food', accountId: 'cash', date: '2026-12-15', note: '第二週外食與精品咖啡' },
      { id: 'tx_202612_12', type: 'expense', amount: 3290, category: 'shopping', accountId: 'card', date: '2026-12-17', note: '冬季保暖外套與圍巾' },
      { id: 'tx_202612_13', type: 'expense', amount: 650, category: 'medical', accountId: 'cash', date: '2026-12-18', note: '牙科例行洗牙與保健品' },
      { id: 'tx_202612_14', type: 'expense', amount: 1980, category: 'entertainment', accountId: 'card', date: '2026-12-21', note: '聖誕交換禮物與電影' },
      { id: 'tx_202612_15', type: 'expense', amount: 2450, category: 'food', accountId: 'epay', date: '2026-12-24', note: '平安夜餐廳大餐' },
      { id: 'tx_202612_16', type: 'expense', amount: 780, category: 'transport', accountId: 'card', date: '2026-12-25', note: '返鄉高鐵車票' },
      { id: 'tx_202612_17', type: 'expense', amount: 1280, category: 'shopping', accountId: 'epay', date: '2026-12-26', note: '生活日用品補貨' },
      { id: 'tx_202612_18', type: 'expense', amount: 1150, category: 'entertainment', accountId: 'card', date: '2026-12-27', note: '串流月費與週末桌遊' },
      { id: 'tx_202612_19', type: 'expense', amount: 420, category: 'food', accountId: 'cash', date: '2026-12-28', note: '早午餐與手搖飲' },
    ],
  };

  let data = loadData();
  let uiState = {
    selectedMonth: getInitialMonth(data.transactions),
    allTime: false,
    trendMode: 'monthly',
    quickInstant: true,
    privacyMode: localStorage.getItem(PRIVACY_KEY) === '1',
    advOpen: false,
    search: '',
    filterType: 'all',
    filterCategory: 'all',
    filterAccount: 'all',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
    invoiceOnly: false,
    selectedCategories: [],
    selectedAccounts: [],
    sortBy: 'date_desc',
    modalTxType: 'expense',
    modalSelectedCategory: 'food',
  };

  // Camera scanner, carrier & mobile back-navigation stack state
  let cameraStream = null;
  let scanRafId = null;
  let lastParsedInvoice = null;
  let pendingCsvRows = [];
  let navStack = [];
  let isHandlingPopstate = false;

  const CODE39_MAP = {
    '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn', '4': 'nnnwwnnnw',
    '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw', '8': 'wnnwnnwnn', '9': 'nnwwnnwnn',
    A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn',
    F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn',
    K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn',
    P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn',
    U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn',
    Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '$': 'nwnwnwnnn',
    '/': 'nwnwnnnwn', '+': 'nwnnnwnwn', '%': 'nnnwnwnwn', '*': 'nwnnwnwnn',
  };

  const $ = (id) => document.getElementById(id);

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeData(raw) {
    const out = raw;
    if (!Array.isArray(out.accounts) || out.accounts.length === 0) {
      out.accounts = clone(DEFAULT_DATA.accounts);
    }
    out.accounts.forEach((a) => {
      if (!a.kind) {
        if (a.id === 'cash') a.kind = 'cash';
        else if (a.id === 'bank') a.kind = 'bank';
        else if (a.id === 'card') a.kind = 'card';
        else a.kind = 'epay';
      }
      if (!a.icon) a.icon = KIND_META[a.kind]?.icon || '💳';
      if (!a.color) a.color = KIND_META[a.kind]?.color || '#6366f1';
    });
    if (!Array.isArray(out.presets)) out.presets = clone(DEFAULT_DATA.presets);
    if (!Array.isArray(out.recurring)) out.recurring = clone(DEFAULT_DATA.recurring);
    if (!out.budgets) out.budgets = clone(DEFAULT_DATA.budgets);
    if (!out.customCategories) out.customCategories = { expense: [], income: [] };
    if (!Array.isArray(out.pendingInbox)) out.pendingInbox = [];
    return out;
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.accounts)) {
          return normalizeData(parsed);
        }
      }
    } catch (err) {
      console.warn('無法讀取 localStorage，將使用預設範例資料:', err);
    }
    return clone(DEFAULT_DATA);
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('儲存失敗:', err);
    }
  }

  function getInitialMonth(txs) {
    if (txs && txs.length > 0) {
      const latest = txs.map((t) => t.date.slice(0, 7)).sort().pop();
      if (latest) return latest;
    }
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  function getTodayStr() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function formatMoney(num, showSign = false) {
    const prefix = data.currency || 'NT$';
    if (uiState.privacyMode) return `${prefix} ••••`;
    const abs = Math.abs(Math.round(num)).toLocaleString('zh-TW');
    if (showSign) {
      if (num > 0) return `+${prefix} ${abs}`;
      if (num < 0) return `-${prefix} ${abs}`;
    } else if (num < 0) {
      return `-${prefix} ${abs}`;
    }
    return `${prefix} ${abs}`;
  }

  function formatShortMoney(num) {
    if (uiState.privacyMode) return '••••';
    const abs = Math.abs(num);
    if (abs >= 10000) return `${(num / 10000).toFixed(abs % 10000 === 0 ? 0 : 1)}萬`;
    if (abs >= 1000) return `${(num / 1000).toFixed(abs % 1000 === 0 ? 0 : 1)}k`;
    return `${Math.round(num)}`;
  }

  function evalAmountExpr(raw) {
    const cleaned = String(raw || '')
      .replace(/,/g, '')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .trim();
    if (!cleaned || !/^[\d+\-*/().\s]+$/.test(cleaned)) return null;
    try {
      const val = Function(`"use strict"; return (${cleaned});`)();
      if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
        return Math.round(val);
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function shiftDateByMonths(dateStr, deltaMonths) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const target = new Date(y, m - 1 + deltaMonths, 1);
    const maxDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    const day = Math.min(d, maxDay);
    return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function shiftMonth(ym, delta) {
    const [y, m] = ym.split('-').map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function formatMonthLabel(ym) {
    const [y, m] = ym.split('-');
    return `${y} 年 ${Number(m)} 月`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg, onUndo = null) {
    const el = $('toast');
    el.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);
    if (typeof onUndo === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = '復原';
      btn.addEventListener('click', () => {
        el.classList.add('hidden');
        onUndo();
      });
      el.appendChild(btn);
    }
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), onUndo ? 5200 : 2800);
  }

  // Tooltip helpers
  const tooltipEl = $('chartTooltip');
  function showTooltip(html, evt) {
    tooltipEl.innerHTML = html;
    tooltipEl.classList.remove('hidden');
    moveTooltip(evt);
  }

  function moveTooltip(evt) {
    const pad = 14;
    let x = evt.clientX + pad;
    let y = evt.clientY - 12;
    const rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 10) x = evt.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = window.innerHeight - rect.height - 10;
    if (y < 10) y = 10;
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function hideTooltip() {
    tooltipEl.classList.add('hidden');
  }

  // Theme
  function initTheme() {
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(THEME_KEY, theme);
  }

  // Query helpers
  function getPeriodTransactions() {
    if (uiState.allTime) return data.transactions;
    return data.transactions.filter((t) => t.date.startsWith(uiState.selectedMonth));
  }

  function getMonthTransactions(ym) {
    return data.transactions.filter((t) => t.date.startsWith(ym));
  }

  function summarize(txs) {
    let income = 0;
    let expense = 0;
    for (const t of txs) {
      if (t.type === 'income') income += Number(t.amount);
      else if (t.type === 'expense') expense += Number(t.amount);
    }
    return { income, expense, net: income - expense };
  }

  function getAccountBalances() {
    const map = {};
    for (const acc of data.accounts) {
      map[acc.id] = {
        ...acc,
        balance: Number(acc.initialBalance || 0),
        txCount: 0,
      };
    }
    for (const t of data.transactions) {
      const amt = Number(t.amount);
      if (t.type === 'transfer') {
        if (map[t.accountId]) {
          map[t.accountId].balance -= amt;
          map[t.accountId].txCount += 1;
        }
        if (map[t.toAccountId]) {
          map[t.toAccountId].balance += amt;
          map[t.toAccountId].txCount += 1;
        }
      } else {
        const target = map[t.accountId];
        if (!target) continue;
        target.txCount += 1;
        target.balance += t.type === 'income' ? amt : -amt;
      }
    }
    return Object.values(map);
  }

  // Populate dropdowns
  function populateStaticFilters() {
    const catSelect = $('filterCategory');
    const prevCat = catSelect.value;
    catSelect.innerHTML = '<option value="all">全部分類</option>';
    const expGroup = document.createElement('optgroup');
    expGroup.label = '支出分類';
    getCategories('expense').forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${c.name}`;
      expGroup.appendChild(opt);
    });
    const incGroup = document.createElement('optgroup');
    incGroup.label = '收入分類';
    getCategories('income').forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${c.name}`;
      incGroup.appendChild(opt);
    });
    const trOpt = document.createElement('option');
    trOpt.value = 'transfer';
    trOpt.textContent = '🔁 帳戶轉帳';
    catSelect.appendChild(expGroup);
    catSelect.appendChild(incGroup);
    catSelect.appendChild(trOpt);
    catSelect.value = prevCat || 'all';

    const fillAccounts = (sel, includeAll = false, keepVal = false) => {
      const prev = sel.value;
      sel.innerHTML = includeAll ? '<option value="all">全部帳戶</option>' : '';
      data.accounts.forEach((a) => {
        const opt = document.createElement('option');
        opt.value = a.id;
        opt.textContent = `${a.icon} ${a.name}`;
        sel.appendChild(opt);
      });
      if (keepVal && prev && [...sel.options].some((o) => o.value === prev)) {
        sel.value = prev;
      }
    };

    fillAccounts($('filterAccount'), true, true);
    fillAccounts($('txAccount'), false, true);
    fillAccounts($('txToAccount'), false, true);
    fillAccounts($('newPresetAccount'), false, false);
    fillAccounts($('newRecAccount'), false, false);
    if ($('csvImportAccount')) fillAccounts($('csvImportAccount'), false, true);

    // Preset categories (expense)
    const preCat = $('newPresetCategory');
    preCat.innerHTML = getCategories('expense').map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
  }

  // Render KPIs
  function renderKPIs() {
    const txs = getPeriodTransactions();
    const stats = summarize(txs);
    const balances = getAccountBalances();

    let totalAssets = 0;
    let totalCardDebt = 0;
    balances.forEach((a) => {
      if (a.kind === 'card') {
        if (a.balance < 0) totalCardDebt += Math.abs(a.balance);
        else totalAssets += a.balance;
      } else {
        totalAssets += a.balance;
      }
    });
    const netWorth = totalAssets - totalCardDebt;

    const periodPrefix = uiState.allTime ? '全部期間' : '本月';
    $('kpiBalanceLabel').textContent = `${periodPrefix}結餘`;
    $('kpiIncomeLabel').textContent = `${periodPrefix}總收入`;
    $('kpiExpenseLabel').textContent = `${periodPrefix}總支出`;

    const balEl = $('kpiBalanceValue');
    balEl.textContent = formatMoney(stats.net);
    balEl.classList.toggle('text-income', stats.net > 0);
    balEl.classList.toggle('text-expense', stats.net < 0);

    const savingsRate = stats.income > 0 ? Math.round((stats.net / stats.income) * 100) : 0;
    $('kpiSavingsRate').textContent = stats.income > 0 ? `儲蓄率 ${savingsRate}%` : '尚無收入';

    $('kpiIncomeValue').textContent = formatMoney(stats.income);
    $('kpiExpenseValue').textContent = formatMoney(stats.expense);
    $('kpiAssetsValue').textContent = formatMoney(netWorth);
    $('kpiAssetsFoot').textContent = totalCardDebt > 0
      ? `資產 ${formatShortMoney(totalAssets)} · 待繳卡費 ${formatShortMoney(totalCardDebt)}`
      : `資產總計 ${formatMoney(totalAssets)} · 無待繳卡費`;
    $('kpiTxCount').textContent = `${txs.length} 筆紀錄`;

    if (uiState.allTime) {
      $('kpiIncomeDelta').textContent = '累計總收入';
      $('kpiExpenseDelta').textContent = '累計總支出';
    } else {
      const prevStats = summarize(getMonthTransactions(shiftMonth(uiState.selectedMonth, -1)));
      $('kpiIncomeDelta').textContent = formatDelta(stats.income, prevStats.income);
      $('kpiExpenseDelta').textContent = formatDelta(stats.expense, prevStats.expense);
    }
  }

  function formatDelta(curr, prev) {
    if (prev === 0 && curr === 0) return '較上月持平';
    if (prev === 0) return '上月無紀錄';
    const pct = Math.round(((curr - prev) / prev) * 100);
    const arrow = pct > 0 ? '▲' : pct < 0 ? '▼' : '•';
    return `較上月 ${arrow} ${Math.abs(pct)}%`;
  }

  // Render Smart Insights Strip
  function renderInsights() {
    const strip = $('insightsStrip');
    if (!strip) return;
    const ym = uiState.selectedMonth;
    const [y, m] = ym.split('-').map(Number);
    const daysInMonth = new Date(y, m, 0).getDate();
    const todayStr = getTodayStr();
    const isCurrMonth = todayStr.startsWith(ym);
    const elapsedDays = isCurrMonth ? Math.max(1, Number(todayStr.slice(8, 10))) : daysInMonth;

    const currTxs = getMonthTransactions(ym);
    const currStats = summarize(currTxs);
    const dailyAvg = Math.round(currStats.expense / elapsedDays);
    const projected = Math.round(dailyAvg * daysInMonth);

    // Compare category delta vs previous month
    const prevYm = shiftMonth(ym, -1);
    const prevTxs = getMonthTransactions(prevYm);
    const currByCat = {};
    const prevByCat = {};
    currTxs.filter((t) => t.type === 'expense').forEach((t) => { currByCat[t.category] = (currByCat[t.category] || 0) + Number(t.amount); });
    prevTxs.filter((t) => t.type === 'expense').forEach((t) => { prevByCat[t.category] = (prevByCat[t.category] || 0) + Number(t.amount); });
    let topJumpCat = null;
    let topJumpVal = 0;
    Object.keys(currByCat).forEach((catId) => {
      const diff = (currByCat[catId] || 0) - (prevByCat[catId] || 0);
      if (diff > topJumpVal) {
        topJumpVal = diff;
        topJumpCat = catId;
      }
    });

    // Year-to-date summary
    const yearPrefix = `${y}-`;
    const yearStats = summarize(data.transactions.filter((t) => t.date.startsWith(yearPrefix)));

    const jumpMeta = topJumpCat ? getCategoryMeta(topJumpCat) : null;
    const jumpHtml = jumpMeta
      ? `<span>較上月增加最多：</span><strong>${jumpMeta.icon} ${escapeHtml(jumpMeta.name)} (+${formatShortMoney(topJumpVal)})</strong>`
      : `<span>消費控制良好：</span><strong>無明顯暴增分類</strong>`;

    strip.innerHTML = `
      <div class="insight-pill">
        <span class="insight-icon">📅</span>
        <div><span>本月日均支出 </span><strong>${formatMoney(dailyAvg)}</strong><span> · 預估月底 ${formatShortMoney(projected)}</span></div>
      </div>
      <div class="insight-pill">
        <span class="insight-icon">📈</span>
        <div>${jumpHtml}</div>
      </div>
      <div class="insight-pill">
        <span class="insight-icon">🏆</span>
        <div><span>${y} 年累計結餘 </span><strong class="${yearStats.net >= 0 ? 'text-income' : 'text-expense'}">${formatMoney(yearStats.net)}</strong></div>
      </div>
    `;
  }

  // Render Quick Presets Bar
  function renderPresets() {
    const container = $('presetList');
    if (!data.presets || data.presets.length === 0) {
      container.innerHTML = '<span class="card-desc">尚未設定快選項目，點擊右側「管理快選」新增。</span>';
      return;
    }
    container.innerHTML = data.presets
      .map(
        (p) => `
          <button type="button" class="preset-chip" data-preset-id="${escapeHtml(p.id)}">
            <span>${escapeHtml(p.icon)}</span>
            <span>${escapeHtml(p.label)}</span>
            <span class="preset-amt">${formatMoney(p.amount)}</span>
          </button>
        `
      )
      .join('');
  }

  // Render Trend Chart
  function renderTrendChart() {
    const container = $('trendChartContainer');
    const legendEl = $('trendLegend');

    if (uiState.trendMode === 'monthly') {
      $('trendSubtitle').textContent = `以 ${formatMonthLabel(uiState.selectedMonth)} 往回推算近 6 個月收支比較`;
      legendEl.innerHTML = `
        <span class="legend-item"><i class="swatch swatch-income"></i>收入</span>
        <span class="legend-item"><i class="swatch swatch-expense"></i>支出</span>
        <span class="legend-item"><i class="swatch swatch-net"></i>結餘趨勢</span>
      `;
      renderMonthlyBarChart(container, 6);
    } else if (uiState.trendMode === 'yearly') {
      const y = uiState.selectedMonth.slice(0, 4);
      $('trendSubtitle').textContent = `${y} 年 1 ～ 12 月全年度收支與結餘總覽`;
      legendEl.innerHTML = `
        <span class="legend-item"><i class="swatch swatch-income"></i>收入</span>
        <span class="legend-item"><i class="swatch swatch-expense"></i>支出</span>
        <span class="legend-item"><i class="swatch swatch-net"></i>結餘趨勢</span>
      `;
      renderMonthlyBarChart(container, 12);
    } else {
      $('trendSubtitle').textContent = `${formatMonthLabel(uiState.selectedMonth)} 每日支出變化趨勢`;
      legendEl.innerHTML = `<span class="legend-item"><i class="swatch swatch-expense"></i>每日支出</span>`;
      renderDailyAreaChart(container);
    }
  }

  function renderMonthlyBarChart(container, count = 6) {
    const months = [];
    if (count === 12) {
      const y = uiState.selectedMonth.slice(0, 4);
      for (let m = 1; m <= 12; m++) {
        const ym = `${y}-${String(m).padStart(2, '0')}`;
        const s = summarize(getMonthTransactions(ym));
        months.push({ ym, label: `${m}月`, ...s });
      }
    } else {
      for (let i = 5; i >= 0; i--) {
        const ym = shiftMonth(uiState.selectedMonth, -i);
        const s = summarize(getMonthTransactions(ym));
        months.push({ ym, label: `${Number(ym.slice(5))}月`, ...s });
      }
    }

    const W = 640;
    const H = 250;
    const pad = { top: 20, right: 20, bottom: 34, left: 52 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    const maxVal = Math.max(1000, ...months.map((m) => Math.max(m.income, m.expense, Math.max(0, m.net))));
    const niceMax = Math.ceil(maxVal / 5000) * 5000 || 5000;
    const yScale = (v) => pad.top + innerH - (Math.max(0, v) / niceMax) * innerH;

    const slotW = innerW / months.length;
    const barW = Math.min(24, slotW * 0.26);

    let gridSvg = '';
    for (let i = 0; i <= 4; i++) {
      const val = (niceMax / 4) * i;
      const y = yScale(val);
      gridSvg += `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="var(--border)" stroke-dasharray="${i === 0 ? '0' : '4 4'}" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${formatShortMoney(val)}</text>
      `;
    }

    let barsSvg = '';
    const linePoints = [];
    let hoverZones = '';

    months.forEach((m, idx) => {
      const cx = pad.left + slotW * idx + slotW / 2;
      const incY = yScale(m.income);
      const incH = pad.top + innerH - incY;
      const expY = yScale(m.expense);
      const expH = pad.top + innerH - expY;
      const netY = yScale(Math.max(0, m.net));

      linePoints.push({ x: cx, y: netY, m });

      barsSvg += `
        <rect x="${cx - barW - 2}" y="${incY}" width="${barW}" height="${Math.max(0, incH)}" rx="4" fill="var(--income)" opacity="0.88" />
        <rect x="${cx + 2}" y="${expY}" width="${barW}" height="${Math.max(0, expH)}" rx="4" fill="var(--expense)" opacity="0.88" />
        <text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="12" font-weight="${m.ym === uiState.selectedMonth ? '700' : '500'}" fill="${m.ym === uiState.selectedMonth ? 'var(--text)' : 'var(--text-muted)'}">${m.label}</text>
      `;

      hoverZones += `
        <rect class="chart-hover-zone" data-idx="${idx}" x="${pad.left + slotW * idx}" y="${pad.top}" width="${slotW}" height="${innerH}" fill="transparent" style="cursor:pointer;" />
      `;
    });

    const pathD = linePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const dotsSvg = linePoints
      .map((p) => `<circle cx="${p.x}" cy="${p.y}" r="4.2" fill="var(--surface)" stroke="var(--net)" stroke-width="2.5" />`)
      .join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="近 6 個月收支比較圖">
        ${gridSvg}
        ${barsSvg}
        <path d="${pathD}" fill="none" stroke="var(--net)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        ${dotsSvg}
        ${hoverZones}
      </svg>
    `;

    container.querySelectorAll('.chart-hover-zone').forEach((zone) => {
      const m = months[Number(zone.dataset.idx)];
      zone.addEventListener('mouseenter', (e) => {
        zone.setAttribute('fill', 'var(--primary-soft)');
        showTooltip(
          `<strong>${formatMonthLabel(m.ym)}</strong><br/>
           收入：${formatMoney(m.income)}<br/>
           支出：${formatMoney(m.expense)}<br/>
           結餘：${formatMoney(m.net, true)}`,
          e
        );
      });
      zone.addEventListener('mousemove', moveTooltip);
      zone.addEventListener('mouseleave', () => {
        zone.setAttribute('fill', 'transparent');
        hideTooltip();
      });
      zone.addEventListener('click', () => {
        uiState.selectedMonth = m.ym;
        uiState.allTime = false;
        syncControls();
        renderAll();
      });
    });
  }

  function renderDailyAreaChart(container) {
    const [y, m] = uiState.selectedMonth.split('-').map(Number);
    const daysInMonth = new Date(y, m, 0).getDate();
    const daily = Array.from({ length: daysInMonth }, (_, i) => ({
      day: i + 1,
      date: `${uiState.selectedMonth}-${String(i + 1).padStart(2, '0')}`,
      expense: 0,
      income: 0,
    }));

    getMonthTransactions(uiState.selectedMonth).forEach((t) => {
      const d = Number(t.date.slice(8, 10));
      if (d >= 1 && d <= daysInMonth) {
        if (t.type === 'expense') daily[d - 1].expense += Number(t.amount);
        else if (t.type === 'income') daily[d - 1].income += Number(t.amount);
      }
    });

    const W = 640;
    const H = 250;
    const pad = { top: 20, right: 18, bottom: 34, left: 52 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    const maxExp = Math.max(1000, ...daily.map((d) => d.expense));
    const niceMax = Math.ceil(maxExp / 1000) * 1000;
    const xScale = (idx) => pad.left + (idx / Math.max(1, daysInMonth - 1)) * innerW;
    const yScale = (v) => pad.top + innerH - (v / niceMax) * innerH;

    let gridSvg = '';
    for (let i = 0; i <= 4; i++) {
      const val = (niceMax / 4) * i;
      const yPos = yScale(val);
      gridSvg += `
        <line x1="${pad.left}" y1="${yPos}" x2="${W - pad.right}" y2="${yPos}" stroke="var(--border)" stroke-dasharray="${i === 0 ? '0' : '4 4'}" />
        <text x="${pad.left - 8}" y="${yPos + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${formatShortMoney(val)}</text>
      `;
    }

    const pts = daily.map((d, idx) => ({ x: xScale(idx), y: yScale(d.expense), d }));
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x} ${pad.top + innerH} L ${pts[0].x} ${pad.top + innerH} Z`;

    let xLabels = '';
    daily.forEach((d, idx) => {
      if (d.day === 1 || d.day % 5 === 0 || d.day === daysInMonth) {
        xLabels += `<text x="${xScale(idx)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${d.day}日</text>`;
      }
    });

    const dots = pts
      .map(
        (p, idx) => `
          <circle class="daily-dot" data-idx="${idx}" cx="${p.x}" cy="${p.y}" r="${p.d.expense > 0 ? 4 : 2.5}"
            fill="${p.d.expense > 0 ? 'var(--expense)' : 'var(--border)'}"
            stroke="var(--surface)" stroke-width="1.5" style="cursor:pointer;" />
        `
      )
      .join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="本月每日支出趨勢圖">
        <defs>
          <linearGradient id="dailyAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--expense)" stop-opacity="0.28" />
            <stop offset="100%" stop-color="var(--expense)" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${gridSvg}
        <path d="${areaD}" fill="url(#dailyAreaGrad)" />
        <path d="${lineD}" fill="none" stroke="var(--expense)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
        ${xLabels}
        ${dots}
      </svg>
    `;

    container.querySelectorAll('.daily-dot').forEach((dot) => {
      const d = daily[Number(dot.dataset.idx)];
      dot.addEventListener('mouseenter', (e) => {
        dot.setAttribute('r', '6');
        showTooltip(`<strong>${d.date}</strong><br/>當日支出：${formatMoney(d.expense)}<br/>當日收入：${formatMoney(d.income)}`, e);
      });
      dot.addEventListener('mousemove', moveTooltip);
      dot.addEventListener('mouseleave', () => {
        dot.setAttribute('r', d.expense > 0 ? '4' : '2.5');
        hideTooltip();
      });
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        showTooltip(`<strong>${d.date}</strong><br/>當日支出：${formatMoney(d.expense)}<br/>當日收入：${formatMoney(d.income)}`, e);
      });
    });
  }

  // Render Donut Chart
  function renderDonutChart() {
    const stage = $('donutChartContainer');
    const legend = $('donutLegend');
    const txs = getPeriodTransactions().filter((t) => t.type === 'expense');
    const total = txs.reduce((s, t) => s + Number(t.amount), 0);

    const byCat = {};
    txs.forEach((t) => {
      byCat[t.category] = (byCat[t.category] || 0) + Number(t.amount);
    });

    const items = Object.entries(byCat)
      .map(([id, amount]) => ({
        id,
        amount,
        pct: total > 0 ? (amount / total) * 100 : 0,
        meta: getCategoryMeta(id),
      }))
      .sort((a, b) => b.amount - a.amount);

    $('donutSubtitle').textContent = uiState.allTime
      ? '全部期間各分類支出佔比'
      : `${formatMonthLabel(uiState.selectedMonth)} 各分類消費佔比`;

    if (items.length === 0 || total === 0) {
      $('topCategoryPill').textContent = '最高：尚無支出';
      stage.innerHTML = `
        <svg width="176" height="176" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="66" fill="none" stroke="var(--border)" stroke-width="20" />
          <text x="90" y="94" text-anchor="middle" font-size="13" fill="var(--text-muted)">尚無支出</text>
        </svg>
      `;
      legend.innerHTML = '<p class="card-desc">此期間尚無支出紀錄。</p>';
      return;
    }

    $('topCategoryPill').textContent = `最高：${items[0].meta.icon} ${items[0].meta.name} (${Math.round(items[0].pct)}%)`;

    const r = 66;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const slices = items
      .map((item, idx) => {
        const len = (item.amount / total) * circ;
        const dash = `${Math.max(1, len - 1.5)} ${circ}`;
        const dashOffset = -offset;
        offset += len;
        return `
          <circle class="donut-slice" data-idx="${idx}" cx="90" cy="90" r="${r}"
            fill="none" stroke="${item.meta.color}" stroke-width="20"
            stroke-dasharray="${dash}" stroke-dashoffset="${dashOffset}"
            transform="rotate(-90 90 90)" style="cursor:pointer; transition: stroke-width 0.15s ease;" />
        `;
      })
      .join('');

    stage.innerHTML = `
      <svg width="176" height="176" viewBox="0 0 180 180" role="img" aria-label="支出分類甜甜圈圖">
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="20" />
        ${slices}
        <text x="90" y="83" text-anchor="middle" font-size="11" fill="var(--text-muted)">總支出</text>
        <text x="90" y="103" text-anchor="middle" font-size="15" font-weight="800" fill="var(--text)">${formatShortMoney(total)}</text>
      </svg>
    `;

    legend.innerHTML = items
      .map(
        (item, idx) => `
          <div class="donut-legend-item" data-idx="${idx}">
            <div class="donut-legend-left">
              <span class="donut-color" style="background:${item.meta.color}"></span>
              <span>${item.meta.icon} ${escapeHtml(item.meta.name)}</span>
            </div>
            <div class="donut-legend-right">
              <strong>${formatMoney(item.amount)}</strong>
              <span class="donut-pct">${item.pct.toFixed(1)}%</span>
            </div>
          </div>
        `
      )
      .join('');

    const sliceEls = stage.querySelectorAll('.donut-slice');
    const legendEls = legend.querySelectorAll('.donut-legend-item');

    const highlight = (idx, active, evt) => {
      sliceEls.forEach((s, i) => {
        s.setAttribute('stroke-width', active && i === idx ? '24' : '20');
        s.style.opacity = active && i !== idx ? '0.45' : '1';
      });
      legendEls.forEach((l, i) => l.classList.toggle('active', active && i === idx));
      if (active && evt) {
        const it = items[idx];
        showTooltip(`<strong>${it.meta.icon} ${escapeHtml(it.meta.name)}</strong><br/>金額：${formatMoney(it.amount)}<br/>佔比：${it.pct.toFixed(1)}%`, evt);
      } else {
        hideTooltip();
      }
    };

    sliceEls.forEach((el) => {
      const idx = Number(el.dataset.idx);
      el.addEventListener('mouseenter', (e) => highlight(idx, true, e));
      el.addEventListener('mousemove', moveTooltip);
      el.addEventListener('mouseleave', () => highlight(idx, false));
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        highlight(idx, true, e);
      });
    });

    legendEls.forEach((el) => {
      const idx = Number(el.dataset.idx);
      el.addEventListener('mouseenter', (e) => highlight(idx, true, e));
      el.addEventListener('mouseleave', () => highlight(idx, false));
    });
  }

  // Render Budgets
  function renderBudgets() {
    const listEl = $('budgetList');
    const monthTxs = getMonthTransactions(uiState.selectedMonth).filter((t) => t.type === 'expense');
    const spentMap = {};
    monthTxs.forEach((t) => {
      spentMap[t.category] = (spentMap[t.category] || 0) + Number(t.amount);
    });

    let totalBudget = 0;
    let totalSpent = 0;

    const rows = getCategories('expense').map((cat) => {
      const budget = Number((data.budgets && data.budgets[cat.id]) || 0);
      const spent = spentMap[cat.id] || 0;
      totalBudget += budget;
      totalSpent += spent;
      const ratio = budget > 0 ? (spent / budget) * 100 : 0;
      return { cat, budget, spent, ratio };
    });

    const totalPct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
    $('budgetSummaryText').textContent = `${formatMonthLabel(uiState.selectedMonth)} 已使用 ${formatMoney(totalSpent)} / ${formatMoney(totalBudget)}（${totalPct}%）`;

    listEl.innerHTML = rows
      .filter((r) => r.budget > 0 || r.spent > 0)
      .sort((a, b) => b.ratio - a.ratio)
      .map((r) => {
        const clamped = Math.min(100, Math.round(r.ratio));
        let cls = 'progress-safe';
        let badge = '';
        if (r.budget > 0 && r.ratio > 100) {
          cls = 'progress-over';
          badge = `<span class="status-tag tag-over">超支 ${Math.round(r.ratio - 100)}%</span>`;
        } else if (r.budget > 0 && r.ratio >= 80) {
          cls = 'progress-warn';
          badge = `<span class="status-tag tag-warn">已達 ${Math.round(r.ratio)}%</span>`;
        }
        return `
          <div class="budget-item">
            <div class="budget-row">
              <span class="budget-cat">${r.cat.icon} ${escapeHtml(r.cat.name)}${badge}</span>
              <span class="budget-nums"><strong>${formatMoney(r.spent)}</strong> / ${formatMoney(r.budget)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${cls}" style="width:${clamped}%"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Render Accounts (Asset + Credit Card Debt + Ledger shortcut + Pay Card shortcut)
  function renderAccounts() {
    const listEl = $('accountList');
    const balances = getAccountBalances();

    listEl.innerHTML = balances
      .map((acc) => {
        const kindInfo = KIND_META[acc.kind] || KIND_META.cash;
        const isCard = acc.kind === 'card';
        const unpaid = isCard && acc.balance < 0 ? Math.abs(acc.balance) : 0;
        const balText = isCard
          ? unpaid > 0
            ? `待繳 ${formatMoney(unpaid)}`
            : acc.balance > 0
              ? `溢繳 ${formatMoney(acc.balance)}`
              : '已繳清'
          : formatMoney(acc.balance);
        const balCls = isCard ? (unpaid > 0 ? 'text-expense' : 'text-income') : acc.balance < 0 ? 'text-expense' : '';
        const metaText = isCard
          ? `每月 ${acc.billingDay || 15} 號結帳 · 累計 ${acc.txCount} 筆`
          : `開帳 ${formatMoney(acc.initialBalance)} · 累計 ${acc.txCount} 筆`;

        return `
          <div class="account-item">
            <div class="account-left">
              <div class="account-icon" style="border-color:${acc.color}44">${escapeHtml(acc.icon)}</div>
              <div>
                <div class="account-name">
                  <span>${escapeHtml(acc.name)}</span>
                  <span class="kind-tag ${isCard ? 'card-tag' : ''}">${kindInfo.label}</span>
                </div>
                <div class="account-meta">${metaText}</div>
              </div>
            </div>
            <div class="account-right">
              <div class="account-balance ${balCls}">${balText}</div>
              <div class="account-actions">
                <button type="button" class="mini-btn ledger-btn" data-acc-id="${escapeHtml(acc.id)}">查看帳本</button>
                ${isCard && unpaid > 0 ? `<button type="button" class="mini-btn pay-btn" data-pay-card="${escapeHtml(acc.id)}" data-pay-amt="${unpaid}">繳卡費</button>` : ''}
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Render Advanced Multi-Select Chips & Active Filter Bar
  function renderAdvFilterChips() {
    const allCats = [...getCategories('expense'), ...getCategories('income'), getCategoryMeta('transfer')];
    $('advCategoryChips').innerHTML = allCats
      .map((c) => {
        const sel = uiState.selectedCategories.includes(c.id);
        return `<button type="button" class="adv-chip ${sel ? 'selected' : ''}" data-adv-cat="${escapeHtml(c.id)}">${c.icon} ${escapeHtml(c.name)}</button>`;
      })
      .join('');

    $('advAccountChips').innerHTML = data.accounts
      .map((a) => {
        const sel = uiState.selectedAccounts.includes(a.id);
        return `<button type="button" class="adv-chip ${sel ? 'selected' : ''}" data-adv-acc="${escapeHtml(a.id)}">${escapeHtml(a.icon)} ${escapeHtml(a.name)}</button>`;
      })
      .join('');
  }

  function getFilteredTransactions() {
    const accountMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));
    const hasCustomDate = Boolean(uiState.dateFrom || uiState.dateTo);
    let list = hasCustomDate ? [...data.transactions] : [...getPeriodTransactions()];

    if (uiState.dateFrom) {
      list = list.filter((t) => t.date >= uiState.dateFrom);
    }
    if (uiState.dateTo) {
      list = list.filter((t) => t.date <= uiState.dateTo);
    }
    if (uiState.filterType !== 'all') {
      list = list.filter((t) => t.type === uiState.filterType);
    }
    if (uiState.selectedCategories.length > 0) {
      list = list.filter((t) => uiState.selectedCategories.includes(t.category));
    } else if (uiState.filterCategory !== 'all') {
      list = list.filter((t) => t.category === uiState.filterCategory);
    }
    if (uiState.selectedAccounts.length > 0) {
      list = list.filter((t) => uiState.selectedAccounts.includes(t.accountId) || uiState.selectedAccounts.includes(t.toAccountId));
    } else if (uiState.filterAccount !== 'all') {
      list = list.filter((t) => t.accountId === uiState.filterAccount || t.toAccountId === uiState.filterAccount);
    }
    if (uiState.minAmount !== '' && !Number.isNaN(Number(uiState.minAmount))) {
      const minA = Number(uiState.minAmount);
      list = list.filter((t) => Number(t.amount) >= minA);
    }
    if (uiState.maxAmount !== '' && !Number.isNaN(Number(uiState.maxAmount))) {
      const maxA = Number(uiState.maxAmount);
      list = list.filter((t) => Number(t.amount) <= maxA);
    }
    if (uiState.invoiceOnly) {
      list = list.filter((t) => Boolean(t.invoiceNo));
    }
    if (uiState.search.trim()) {
      const q = uiState.search.trim().toLowerCase();
      list = list.filter((t) => {
        const cat = getCategoryMeta(t.category);
        const acc = accountMap[t.accountId];
        const toAcc = accountMap[t.toAccountId];
        const tagsStr = Array.isArray(t.tags) ? t.tags.join(' ').toLowerCase() : '';
        return (
          (t.note || '').toLowerCase().includes(q) ||
          (t.invoiceNo || '').toLowerCase().includes(q) ||
          tagsStr.includes(q) ||
          (cat && cat.name.toLowerCase().includes(q)) ||
          (acc && acc.name.toLowerCase().includes(q)) ||
          (toAcc && toAcc.name.toLowerCase().includes(q)) ||
          t.date.includes(q)
        );
      });
    }

    list.sort((a, b) => {
      switch (uiState.sortBy) {
        case 'date_asc':
          return a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
        case 'amount_desc':
          return Number(b.amount) - Number(a.amount);
        case 'amount_asc':
          return Number(a.amount) - Number(b.amount);
        case 'date_desc':
        default:
          return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      }
    });

    return list;
  }

  function renderActiveFilterTags() {
    const bar = $('activeFilterBar');
    const countBadge = $('advFilterCount');
    const tags = [];
    const accMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));

    if (uiState.dateFrom || uiState.dateTo) {
      tags.push({ key: 'date', label: `日期：${uiState.dateFrom || '起初'} ～ ${uiState.dateTo || '至今'}` });
    }
    if (uiState.minAmount !== '' || uiState.maxAmount !== '') {
      tags.push({ key: 'amount', label: `金額：${uiState.minAmount || '0'} ～ ${uiState.maxAmount || '不限'}` });
    }
    if (uiState.invoiceOnly) {
      tags.push({ key: 'invoice', label: '僅含電子發票' });
    }
    if (uiState.selectedCategories.length > 0) {
      const names = uiState.selectedCategories.map((id) => getCategoryMeta(id).name).join('、');
      tags.push({ key: 'cats', label: `分類：${names}` });
    }
    if (uiState.selectedAccounts.length > 0) {
      const names = uiState.selectedAccounts.map((id) => accMap[id]?.name || id).join('、');
      tags.push({ key: 'accs', label: `帳戶：${names}` });
    }

    if (tags.length > 0) {
      countBadge.textContent = String(tags.length);
      countBadge.classList.remove('hidden');
      bar.innerHTML =
        tags
          .map((t) => `<span class="active-tag">${escapeHtml(t.label)} <button type="button" data-clear-tag="${t.key}" aria-label="移除條件">✕</button></span>`)
          .join('') +
        `<button type="button" class="mini-btn" id="inlineResetFiltersBtn">重設篩選</button>`;
      bar.classList.remove('hidden');
    } else {
      countBadge.classList.add('hidden');
      bar.innerHTML = '';
      bar.classList.add('hidden');
    }
  }

  function resetAllFilters() {
    uiState.search = '';
    uiState.filterType = 'all';
    uiState.filterCategory = 'all';
    uiState.filterAccount = 'all';
    uiState.dateFrom = '';
    uiState.dateTo = '';
    uiState.minAmount = '';
    uiState.maxAmount = '';
    uiState.invoiceOnly = false;
    uiState.selectedCategories = [];
    uiState.selectedAccounts = [];
    $('searchInput').value = '';
    $('filterType').value = 'all';
    $('filterCategory').value = 'all';
    $('filterAccount').value = 'all';
    $('filterDateFrom').value = '';
    $('filterDateTo').value = '';
    $('filterMinAmount').value = '';
    $('filterMaxAmount').value = '';
    $('filterInvoiceOnly').checked = false;
    renderAdvFilterChips();
    renderTransactions();
  }

  // Render Transactions Table
  function renderTransactions() {
    const tbody = $('txTableBody');
    const emptyState = $('emptyState');
    const accountMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));
    const list = getFilteredTransactions();

    renderActiveFilterTags();

    const filteredStats = summarize(list);
    const expRows = list.filter((t) => t.type === 'expense');
    const avgExp = expRows.length > 0 ? Math.round(filteredStats.expense / expRows.length) : 0;
    const avgText = expRows.length > 0 ? ` · 平均每筆支出 ${formatMoney(avgExp)}` : '';
    $('txResultSummary').textContent = `顯示 ${list.length} 筆交易（收入 ${formatMoney(filteredStats.income)} · 支出 ${formatMoney(filteredStats.expense)}${avgText}）`;

    if (list.length === 0) {
      tbody.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    tbody.innerHTML = list
      .map((t) => {
        const isTransfer = t.type === 'transfer';
        const isInc = t.type === 'income';
        const cat = isTransfer ? getCategoryMeta('transfer') : getCategoryMeta(t.category);
        const acc = accountMap[t.accountId] || { name: t.accountId, icon: '💳' };
        const toAcc = isTransfer ? accountMap[t.toAccountId] || { name: t.toAccountId, icon: '💳' } : null;
        const accDisplay = isTransfer
          ? `${acc.icon} ${escapeHtml(acc.name)} → ${toAcc.icon} ${escapeHtml(toAcc.name)}`
          : `${acc.icon} ${escapeHtml(acc.name)}`;

        const amtCls = isTransfer ? 'text-transfer' : isInc ? 'text-income' : 'text-expense';
        const amtText = isTransfer
          ? formatMoney(t.amount)
          : formatMoney(isInc ? Number(t.amount) : -Number(t.amount), true);
        const invBadge = t.invoiceNo ? `<span class="inv-tag">${escapeHtml(t.invoiceNo)}</span>` : '';
        const tagsHtml = Array.isArray(t.tags) && t.tags.length > 0
          ? t.tags.map((tg) => `<span class="tx-tag-chip" data-tag-click="${escapeHtml(tg)}">${escapeHtml(tg)}</span>`).join('')
          : '';

        return `
          <tr>
            <td class="td-date"><span>${escapeHtml(t.date)}</span><span class="account-pill mobile-acc">${accDisplay}</span></td>
            <td class="td-cat"><span class="cat-pill">${cat.icon} ${escapeHtml(cat.name)}</span></td>
            <td class="td-note">${escapeHtml(t.note || '—')}${invBadge}${tagsHtml}</td>
            <td class="td-acc"><span class="account-pill">${accDisplay}</span></td>
            <td class="td-amount align-right tx-amount ${amtCls}">${amtText}</td>
            <td class="td-actions align-right">
              <div class="row-actions">
                <button class="action-link edit" data-id="${escapeHtml(t.id)}">編輯</button>
                <button class="action-link delete" data-id="${escapeHtml(t.id)}">刪除</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function syncControls() {
    $('monthPicker').value = uiState.selectedMonth;
    $('allTimeToggle').classList.toggle('active', uiState.allTime);
    $('quickModeToggle').classList.toggle('active', uiState.quickInstant);
    $('quickModeToggle').textContent = uiState.quickInstant ? '點即入帳' : '開啟微調';
    if ($('privacyIcon')) $('privacyIcon').textContent = uiState.privacyMode ? '🙈' : '👁️';
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      const active = btn.dataset.trend === uiState.trendMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderAll() {
    populateStaticFilters();
    renderAdvFilterChips();
    renderPendingBanner();
    renderKPIs();
    renderInsights();
    renderPresets();
    renderTrendChart();
    renderDonutChart();
    renderBudgets();
    renderAccounts();
    renderTransactions();
  }

  // Modal & Mobile Back-Button Navigation helpers (with hash for Android browsers)
  function pushNavLayer(layer) {
    navStack.push(layer);
    try {
      const hashTag = layer.type === 'modal' ? `#${layer.id}` : '#filters';
      history.pushState({ flowledgerLayer: layer, depth: navStack.length }, '', hashTag);
    } catch (_) {
      // ignore if history API restricted on file://
    }
  }

  function popNavLayerSilently(matchFn) {
    const idx = navStack.findIndex(matchFn);
    if (idx < 0) return;
    navStack.splice(idx, 1);
    if (!isHandlingPopstate) {
      try {
        isHandlingPopstate = true;
        history.back();
      } catch (_) {
        isHandlingPopstate = false;
      }
    }
  }

  function openModal(id) {
    const el = $(id);
    if (!el || !el.classList.contains('hidden')) return;
    el.classList.remove('hidden');
    pushNavLayer({ type: 'modal', id });
  }

  function closeModal(id, fromPopstate = false) {
    const el = $(id);
    if (!el || el.classList.contains('hidden')) return;
    if (id === 'scannerModal') stopCamera();
    el.classList.add('hidden');
    if (!fromPopstate) {
      popNavLayerSilently((l) => l.type === 'modal' && l.id === id);
    }
  }

  function updateInstallmentVisibility() {
    const isNew = !$('txId').value;
    const acc = data.accounts.find((a) => a.id === $('txAccount').value);
    const show = isNew && uiState.modalTxType === 'expense' && acc && acc.kind === 'card';
    $('txInstallmentGroup').classList.toggle('hidden', !show);
    if (!show) $('txInstallments').value = '1';
  }

  function updateCalcPreview() {
    const raw = $('txAmount').value.trim();
    const preview = $('calcPreview');
    if (/[+\-*/×÷−]/.test(raw)) {
      const val = evalAmountExpr(raw);
      if (val !== null) {
        preview.textContent = `= NT$ ${val.toLocaleString('zh-TW')}`;
        preview.classList.remove('hidden');
        return;
      }
    }
    preview.classList.add('hidden');
  }

  function renderCategoryPicker(type, selectedId) {
    uiState.modalTxType = type;
    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });

    const isTransfer = type === 'transfer';
    $('txCategoryGroup').classList.toggle('hidden', isTransfer);
    $('txToAccountGroup').classList.toggle('hidden', !isTransfer);
    $('txTagsGroup').classList.toggle('hidden', isTransfer);
    $('txAccountLabel').textContent = isTransfer ? '轉出帳戶' : '帳戶';

    if (isTransfer) {
      $('txCategory').value = 'transfer';
      updateInstallmentVisibility();
      return;
    }

    const cats = getCategories(type);
    const validSelected = cats.some((c) => c.id === selectedId) ? selectedId : cats[0].id;
    uiState.modalSelectedCategory = validSelected;
    $('txCategory').value = validSelected;

    $('categoryPicker').innerHTML = cats
      .map(
        (c) => `
          <button type="button" class="cat-option ${c.id === validSelected ? 'selected' : ''}" data-cat="${c.id}">
            <span class="cat-emoji">${c.icon}</span>
            <span>${escapeHtml(c.name)}</span>
          </button>
        `
      )
      .join('');
    updateInstallmentVisibility();
  }

  function openTxModal(tx = null, prefill = null) {
    populateStaticFilters();
    const banner = $('txInvoiceBanner');
    banner.classList.add('hidden');
    $('txInvoiceNo').value = '';
    $('calcPreview').classList.add('hidden');
    $('txInstallments').value = '1';

    if (tx) {
      $('txModalTitle').textContent = '編輯交易紀錄';
      $('txId').value = tx.id;
      $('txAmount').value = tx.amount;
      $('txDate').value = tx.date;
      $('txAccount').value = tx.accountId;
      if (tx.toAccountId) $('txToAccount').value = tx.toAccountId;
      $('txNote').value = tx.note || '';
      $('txTags').value = Array.isArray(tx.tags) ? tx.tags.join(' ') : '';
      if (tx.invoiceNo) {
        $('txInvoiceNo').value = tx.invoiceNo;
        banner.textContent = `🧾 電子發票號碼：${tx.invoiceNo}`;
        banner.classList.remove('hidden');
      }
      renderCategoryPicker(tx.type, tx.category);
    } else {
      $('txModalTitle').textContent = prefill?.title || '新增記帳';
      $('txId').value = '';
      $('txAmount').value = prefill?.amount || '';
      const todayStr = getTodayStr();
      $('txDate').value = prefill?.date || (todayStr.startsWith(uiState.selectedMonth) ? todayStr : `${uiState.selectedMonth}-01`);
      $('txAccount').value = prefill?.accountId || data.accounts[0]?.id || 'cash';
      if (prefill?.toAccountId) {
        $('txToAccount').value = prefill.toAccountId;
      } else if (data.accounts.length > 1) {
        $('txToAccount').value = data.accounts[1].id;
      }
      $('txNote').value = prefill?.note || '';
      $('txTags').value = '';
      if (prefill?.invoiceNo) {
        $('txInvoiceNo').value = prefill.invoiceNo;
        banner.textContent = `🧾 已由發票掃描帶入：${prefill.invoiceNo}`;
        banner.classList.remove('hidden');
      }
      renderCategoryPicker(prefill?.type || 'expense', prefill?.category || 'food');
    }
    updateInstallmentVisibility();
    openModal('txModal');
    setTimeout(() => $('txAmount').focus(), 40);
  }

  // ================= Carrier Barcode (Code 39) & Multi-Format Carrier CSV =================
  function renderCarrierBarcode() {
    const stage = $('carrierBarcodeStage');
    const code = String(data.carrierCode || '').trim().toUpperCase();
    if ($('carrierCodeInput')) $('carrierCodeInput').value = code;

    if (!code) {
      stage.innerHTML = '<div class="barcode-empty">尚未設定手機條碼，請於上方輸入您的載具條碼（例如 /AB12345）</div>';
      return;
    }

    const encoded = `*${code}*`;
    const narrow = 2.4;
    const wide = 6.2;
    const height = 84;
    const quiet = 18;
    let x = quiet;
    let rects = '';

    for (let ci = 0; ci < encoded.length; ci++) {
      const pattern = CODE39_MAP[encoded[ci]];
      if (!pattern) continue;
      for (let pi = 0; pi < pattern.length; pi++) {
        const w = pattern[pi] === 'w' ? wide : narrow;
        if (pi % 2 === 0) {
          rects += `<rect x="${x.toFixed(1)}" y="6" width="${w.toFixed(1)}" height="${height}" fill="#0f172a" />`;
        }
        x += w;
      }
      x += narrow; // inter-character gap
    }
    const totalW = Math.ceil(x + quiet);

    stage.innerHTML = `
      <svg viewBox="0 0 ${totalW} ${height + 12}" width="${Math.min(380, totalW)}" role="img" aria-label="手機條碼 ${escapeHtml(code)}">
        <rect x="0" y="0" width="${totalW}" height="${height + 12}" fill="#ffffff" />
        ${rects}
      </svg>
      <div class="barcode-code-text">${escapeHtml(code)}</div>
      <small style="color:#64748b;">財政部電子發票手機條碼 · 結帳時調高螢幕亮度即可刷取</small>
    `;
  }

  function normalizeCsvDate(raw) {
    const s = String(raw || '').trim();
    if (!s) return null;
    // YYYYMMDD
    if (/^\d{8}$/.test(s)) return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
    // ROC YYY/MM/DD or YYY-MM-DD or YYYMMDD
    const roc = s.match(/^(\d{3})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
    if (roc) {
      return `${Number(roc[1]) + 1911}-${roc[2].padStart(2, '0')}-${roc[3].padStart(2, '0')}`;
    }
    const iso = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
    if (iso) {
      return `${iso[1]}-${iso[2].padStart(2, '0')}-${iso[3].padStart(2, '0')}`;
    }
    return null;
  }

  function parseCsvLine(line) {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseCarrierCsv(text) {
    const lines = String(text || '')
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return [];

    const existingInv = new Set(data.transactions.map((t) => t.invoiceNo).filter(Boolean));
    const seenInBatch = new Set();

    // Format 1: MoF e-Invoice Platform M|... / D|... pipe format
    if (lines.some((l) => l.startsWith('M|'))) {
      const map = new Map();
      for (const line of lines) {
        const cols = line.split('|').map((c) => c.trim());
        if (cols[0] === 'M' && cols.length >= 8) {
          const status = cols[8] || '';
          if (/作廢/.test(status)) continue;
          const date = normalizeCsvDate(cols[3]);
          const store = cols[5] || '';
          const invNo = (cols[6] || '').toUpperCase();
          const amount = Math.abs(Number(String(cols[7] || '0').replace(/[^\d.-]/g, '')));
          if (!date || !amount) continue;
          map.set(invNo || `row_${map.size}`, {
            invoiceNo: invNo,
            date,
            amount,
            store,
            items: [],
          });
        } else if (cols[0] === 'D' && cols.length >= 4) {
          const invNo = (cols[1] || '').toUpperCase();
          const item = cols[3];
          if (map.has(invNo) && item) {
            map.get(invNo).items.push(item);
          }
        }
      }
      return [...map.values()].map((r) => {
        const note = r.items.length > 0 ? `${r.store}：${r.items.slice(0, 2).join('、')}` : r.store || `雲端發票 ${r.invoiceNo}`;
        const isDuplicate = Boolean(r.invoiceNo && (existingInv.has(r.invoiceNo) || seenInBatch.has(r.invoiceNo)));
        if (r.invoiceNo) seenInBatch.add(r.invoiceNo);
        return {
          invoiceNo: r.invoiceNo,
          date: r.date,
          amount: r.amount,
          note,
          category: guessCategoryFromText(`${r.store} ${r.items.join(' ')}`),
          isDuplicate,
        };
      });
    }

    // Format 2: Standard CSV (Invos 發票存摺 / MoF header CSV / 雲端發票 App)
    let headerIdx = -1;
    let headers = [];
    for (let i = 0; i < Math.min(6, lines.length); i++) {
      const cols = parseCsvLine(lines[i]);
      const joined = cols.join(' ');
      if (/日期|date/i.test(joined) && /金額|總計|amount|total/i.test(joined)) {
        headerIdx = i;
        headers = cols;
        break;
      }
    }
    if (headerIdx < 0) return [];

    const findCol = (re) => headers.findIndex((h) => re.test(h));
    const idxDate = findCol(/發票日期|消費日期|日期|時間|date/i);
    const idxInv = findCol(/發票號碼|號碼|字軌|invoice/i);
    const idxAmt = findCol(/總金額|消費金額|總計|金額|小計|amount|total/i);
    const idxStore = findCol(/商店|商家|賣方名稱|賣方|店名|通路|store|merchant/i);
    const idxItem = findCol(/品名|明細|商品|備註|note|item/i);
    const idxStatus = findCol(/狀態|status/i);

    const results = [];
    for (let i = headerIdx + 1; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i]);
      if (idxStatus >= 0 && /作廢/.test(cols[idxStatus] || '')) continue;
      const date = normalizeCsvDate(cols[idxDate]);
      const amount = Math.abs(Number(String(cols[idxAmt] || '0').replace(/[^\d.-]/g, '')));
      if (!date || !amount) continue;
      const invNo = idxInv >= 0 ? String(cols[idxInv] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
      const store = idxStore >= 0 ? cols[idxStore] || '' : '';
      const item = idxItem >= 0 ? cols[idxItem] || '' : '';
      const note = [store, item].filter(Boolean).join('：') || (invNo ? `雲端發票 ${invNo}` : '載具發票');
      const isDuplicate = Boolean(invNo && (existingInv.has(invNo) || seenInBatch.has(invNo)));
      if (invNo) seenInBatch.add(invNo);
      results.push({
        invoiceNo: invNo,
        date,
        amount,
        note,
        category: guessCategoryFromText(`${store} ${item}`),
        isDuplicate,
      });
    }
    return results;
  }

  function showCsvPreview(rows) {
    const box = $('csvPreviewBox');
    pendingCsvRows = rows || [];
    if (pendingCsvRows.length === 0) {
      box.innerHTML = '<div class="parsed-invoice-dup">⚠️ 找不到可匯入的發票資料，請確認檔案為財政部大平台或發票 App（如發票存摺）匯出的 CSV 明細。</div>';
      box.classList.remove('hidden');
      return;
    }

    const fresh = pendingCsvRows.filter((r) => !r.isDuplicate);
    const dupCount = pendingCsvRows.length - fresh.length;
    const totalFreshAmt = fresh.reduce((s, r) => s + r.amount, 0);

    box.innerHTML = `
      <div class="parsed-invoice-head">
        <span>✅ 解析出 ${pendingCsvRows.length} 筆發票（可入帳 ${fresh.length} 筆 · 重複略過 ${dupCount} 筆）</span>
        <span class="text-expense">${formatMoney(totalFreshAmt)}</span>
      </div>
      <div class="csv-preview-list">
        ${pendingCsvRows
          .slice(0, 50)
          .map((r) => {
            const cat = getCategoryMeta(r.category);
            return `
              <div class="csv-preview-row ${r.isDuplicate ? 'is-dup' : ''}">
                <div>
                  <strong>${escapeHtml(r.date)}</strong> · ${cat.icon} ${escapeHtml(r.note)}
                  ${r.invoiceNo ? `<span class="inv-tag">${escapeHtml(r.invoiceNo)}</span>` : ''}
                  ${r.isDuplicate ? '<span class="status-tag tag-warn">已存在</span>' : ''}
                </div>
                <strong class="text-expense">${formatMoney(r.amount)}</strong>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="parsed-invoice-actions">
        <button type="button" id="confirmCsvImportBtn" class="btn btn-sm btn-primary" ${fresh.length === 0 ? 'disabled' : ''}>確認匯入 ${fresh.length} 筆新發票</button>
      </div>
    `;
    box.classList.remove('hidden');

    const btn = $('confirmCsvImportBtn');
    if (btn && fresh.length > 0) {
      btn.addEventListener('click', () => {
        const targetAcc = $('csvImportAccount').value || data.accounts[0].id;
        fresh.forEach((r) => {
          data.transactions.push({
            id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            type: 'expense',
            amount: r.amount,
            category: r.category,
            accountId: targetAcc,
            date: r.date,
            note: r.note,
            ...(r.invoiceNo ? { invoiceNo: r.invoiceNo } : {}),
          });
        });
        saveData();
        const latest = fresh.map((r) => r.date.slice(0, 7)).sort().pop();
        if (latest) uiState.selectedMonth = latest;
        uiState.allTime = false;
        syncControls();
        renderAll();
        closeModal('scannerModal');
        showToast(`🎉 已批次匯入 ${fresh.length} 筆載具發票（共 ${formatMoney(totalFreshAmt)}）`);
      });
    }
  }

  function switchInvoiceTab(tab) {
    if (tab !== 'qr') stopCamera();
    document.querySelectorAll('[data-inv-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.invTab === tab);
    });
    $('invTabCarrier').classList.toggle('hidden', tab !== 'carrier');
    $('invTabCsv').classList.toggle('hidden', tab !== 'csv');
    $('invTabQr').classList.toggle('hidden', tab !== 'qr');
  }

  // ================= Taiwan e-Invoice QR Code Parser =================
  function guessCategoryFromText(text) {
    const t = String(text || '');
    if (/咖啡|拿鐵|茶|便當|餐|麵|飯|火鍋|早餐|超商|牛奶|麵包|飲料|三明治|漢堡|壽司|麥當勞|星巴克|7-11|全家|食/.test(t)) return 'food';
    if (/高鐵|捷運|台鐵|公車|加油|中油|停車|計程車|Uber|票|車|油/.test(t)) return 'transport';
    if (/藥|診所|醫院|掛號|牙醫|保健|維他命|康是美/.test(t)) return 'medical';
    if (/書|課程|文具|誠品|博客來/.test(t)) return 'education';
    if (/電影|威秀|遊戲|KTV|展|門票|訂閱|Netflix|Spotify/.test(t)) return 'entertainment';
    if (/電費|水費|瓦斯|房租|電信|中華電信|網路|管理費/.test(t)) return 'housing';
    if (/衣|鞋|包|外套|3C|日用|全聯|家樂福|屈臣氏|寶雅|生活|雜貨/.test(t)) return 'shopping';
    return 'food';
  }

  function parseTaiwanInvoiceQR(raw) {
    const clean = String(raw || '').trim();
    if (clean.length < 53) return null;
    const match = clean.match(/^([A-Z]{2}\d{8})(\d{7})([0-9A-Za-z]{4})([0-9A-Fa-f]{8})([0-9A-Fa-f]{8})(\d{8})(\d{8})/);
    if (!match) return null;

    const invoiceNo = match[1];
    const roc = match[2];
    const year = Number(roc.slice(0, 3)) + 1911;
    const month = roc.slice(3, 5);
    const day = roc.slice(5, 7);
    const date = `${year}-${month}-${day}`;

    const salesAmt = parseInt(match[4], 16) || 0;
    const totalAmt = parseInt(match[5], 16) || salesAmt;
    const sellerTaxId = match[7];

    // Extract item details after position 77
    const items = [];
    if (clean.length > 77) {
      const tail = clean.slice(77);
      const parts = tail.split(':').filter((p) => p !== '');
      // Find encoding flag (usually after ** and 2 numeric counts)
      let startIdx = 0;
      for (let i = 0; i < Math.min(6, parts.length); i++) {
        if (/^\*+$/.test(parts[i])) {
          startIdx = i + 4; // skip **, itemCount, totalCount, encoding
          break;
        }
      }
      for (let i = startIdx; i + 2 < parts.length; i += 3) {
        const name = parts[i].trim();
        const qty = parts[i + 1];
        const price = parts[i + 2];
        if (name && !/^\*+$/.test(name)) {
          items.push(`${name}×${qty}`);
        }
      }
    }

    const note = items.length > 0 ? items.slice(0, 3).join('、') : `電子發票 ${invoiceNo}`;
    const category = guessCategoryFromText(note);
    const isDuplicate = data.transactions.some((t) => t.invoiceNo === invoiceNo);

    return {
      invoiceNo,
      date,
      amount: totalAmt,
      sellerTaxId,
      items,
      note,
      category,
      isDuplicate,
    };
  }

  function showParsedInvoice(parsed) {
    const card = $('parsedInvoiceCard');
    if (!parsed) {
      card.innerHTML = `<div class="parsed-invoice-dup">⚠️ 無法辨識為台灣電子發票左側 QR Code 格式，請確認對準左邊 QR Code 或重新拍攝。</div>`;
      card.classList.remove('hidden');
      lastParsedInvoice = null;
      return;
    }
    lastParsedInvoice = parsed;
    const cat = getCategoryMeta(parsed.category);
    card.innerHTML = `
      <div class="parsed-invoice-head">
        <span>✅ 解析成功：${escapeHtml(parsed.invoiceNo)}</span>
        <span class="text-expense">${formatMoney(parsed.amount)}</span>
      </div>
      <div>日期：<strong>${escapeHtml(parsed.date)}</strong> · 推測分類：<strong>${cat.icon} ${escapeHtml(cat.name)}</strong></div>
      <div>明細備註：${escapeHtml(parsed.note)}</div>
      ${parsed.isDuplicate ? '<div class="parsed-invoice-dup">⚠️ 此發票號碼已經入帳過，請確認是否重複！</div>' : ''}
      <div class="parsed-invoice-actions">
        <button type="button" class="btn btn-sm btn-primary" id="invoiceDirectSaveBtn">直接入帳</button>
        <button type="button" class="btn btn-sm btn-ghost" id="invoiceEditFillBtn">帶入表單微調</button>
      </div>
    `;
    card.classList.remove('hidden');

    $('invoiceDirectSaveBtn').addEventListener('click', () => {
      if (!lastParsedInvoice) return;
      if (lastParsedInvoice.isDuplicate && !confirm('此發票號碼已存在，仍要重複入帳嗎？')) return;
      const defaultAcc = data.accounts.find((a) => a.kind === 'epay' || a.kind === 'cash')?.id || data.accounts[0].id;
      data.transactions.push({
        id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        type: 'expense',
        amount: lastParsedInvoice.amount,
        category: lastParsedInvoice.category,
        accountId: defaultAcc,
        date: lastParsedInvoice.date,
        note: lastParsedInvoice.note,
        invoiceNo: lastParsedInvoice.invoiceNo,
      });
      saveData();
      uiState.selectedMonth = lastParsedInvoice.date.slice(0, 7);
      uiState.allTime = false;
      syncControls();
      renderAll();
      closeModal('scannerModal');
      showToast(`已入帳發票 ${lastParsedInvoice.invoiceNo} (${formatMoney(lastParsedInvoice.amount)})`);
    });

    $('invoiceEditFillBtn').addEventListener('click', () => {
      if (!lastParsedInvoice) return;
      const p = lastParsedInvoice;
      closeModal('scannerModal', true);
      navStack = navStack.filter((l) => !(l.type === 'modal' && l.id === 'scannerModal'));
      openTxModal(null, {
        title: '電子發票入帳確認',
        type: 'expense',
        amount: p.amount,
        date: p.date,
        category: p.category,
        note: p.note,
        invoiceNo: p.invoiceNo,
      });
    });
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $('scannerStatus').textContent = '此瀏覽器不支援鏡頭存取，請改用「拍照 / 選發票圖片」或手動貼上。';
      return;
    }
    try {
      stopCamera();
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      const video = $('qrVideo');
      video.srcObject = cameraStream;
      await video.play();
      video.classList.remove('hidden');
      $('scannerPlaceholder').classList.add('hidden');
      $('scannerFrame').classList.remove('hidden');
      $('startCameraBtn').classList.add('hidden');
      $('stopCameraBtn').classList.remove('hidden');

      const detector = 'BarcodeDetector' in window ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
      const canvas = $('qrCanvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      const tick = async () => {
        if (!cameraStream) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          try {
            if (detector) {
              const codes = await detector.detect(video);
              if (codes && codes.length > 0) {
                for (const c of codes) {
                  const parsed = parseTaiwanInvoiceQR(c.rawValue);
                  if (parsed) {
                    stopCamera();
                    showParsedInvoice(parsed);
                    return;
                  }
                }
              }
            } else if (typeof window.jsQR === 'function') {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const code = window.jsQR(imgData.data, imgData.width, imgData.height);
              if (code && code.data) {
                const parsed = parseTaiwanInvoiceQR(code.data);
                if (parsed) {
                  stopCamera();
                  showParsedInvoice(parsed);
                  return;
                }
              }
            }
          } catch (_) {
            // ignore transient frame errors
          }
        }
        scanRafId = requestAnimationFrame(tick);
      };
      scanRafId = requestAnimationFrame(tick);
    } catch (err) {
      $('scannerStatus').textContent = '無法開啟鏡頭（請確認已允許相機權限或使用 HTTPS 連線），也可改用「拍照 / 選發票圖片」。';
    }
  }

  function stopCamera() {
    if (scanRafId) {
      cancelAnimationFrame(scanRafId);
      scanRafId = null;
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      cameraStream = null;
    }
    $('qrVideo').classList.add('hidden');
    $('scannerFrame').classList.add('hidden');
    $('scannerPlaceholder').classList.remove('hidden');
    $('startCameraBtn').classList.remove('hidden');
    $('stopCameraBtn').classList.add('hidden');
  }

  function decodeQrFromImageFile(file) {
    if (!file) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = async () => {
      try {
        let foundRaw = null;
        if ('BarcodeDetector' in window) {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          const codes = await detector.detect(img);
          for (const c of codes) {
            if (parseTaiwanInvoiceQR(c.rawValue)) {
              foundRaw = c.rawValue;
              break;
            }
          }
        }
        if (!foundRaw && typeof window.jsQR === 'function') {
          const canvas = $('qrCanvas');
          const maxDim = 1200;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = window.jsQR(imgData.data, imgData.width, imgData.height);
          if (code && code.data) foundRaw = code.data;
        }
        showParsedInvoice(foundRaw ? parseTaiwanInvoiceQR(foundRaw) : null);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.src = url;
  }

  // ================= Pending Auto-Import Inbox & URL Notification Parser =================
  function extractAmountFromNotification(text) {
    const cleaned = String(text || '')
      .replace(/末[四4]碼\s*\d{4}/g, '')
      .replace(/卡號[^\d]*\d{4,}/g, '')
      .replace(/\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}/g, '')
      .replace(/\d{1,2}:\d{2}/g, '');
    const patterns = [
      /(?:NT\$|NTD|TWD|\$|新台幣)\s*([\d,]+(?:\.\d+)?)/i,
      /(?:消費|付款|刷卡|扣款|金額|支出|總計|小計)[^\d]{0,4}([\d,]+(?:\.\d+)?)/i,
      /([\d,]+(?:\.\d+)?)\s*元/,
    ];
    for (const re of patterns) {
      const m = cleaned.match(re);
      if (m) {
        const val = Math.round(Number(m[1].replace(/,/g, '')));
        if (val > 0 && val < 10000000) return val;
      }
    }
    return null;
  }

  function resolveAccountId(hint, text) {
    if (hint) {
      const byId = data.accounts.find((a) => a.id === hint);
      if (byId) return byId.id;
      const byKind = data.accounts.find((a) => a.kind === hint);
      if (byKind) return byKind.id;
    }
    const combined = `${hint || ''} ${text || ''}`;
    if (/信用卡|刷卡|銀行|中信|國泰|玉山|台新|富邦|VISA|Master/i.test(combined)) {
      const card = data.accounts.find((a) => a.kind === 'card');
      if (card) return card.id;
    }
    if (/LINE Pay|街口|悠遊卡|行動支付|Apple Pay|全支付/i.test(combined)) {
      const epay = data.accounts.find((a) => a.kind === 'epay');
      if (epay) return epay.id;
    }
    return data.accounts[0]?.id || 'cash';
  }

  function enqueuePendingItem(rawItem) {
    const amount = Number(rawItem.amount);
    if (!amount || amount <= 0) return false;
    const date = rawItem.date || getTodayStr();
    const note = String(rawItem.note || '自動捕捉消費').trim().slice(0, 80);
    const isDup =
      data.pendingInbox.some((p) => p.amount === amount && p.date === date && p.note === note) ||
      data.transactions.some((t) => t.amount === amount && t.date === date && t.note === note);
    if (isDup) return false;

    data.pendingInbox.push({
      id: `pend_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      amount,
      note,
      category: rawItem.category || guessCategoryFromText(note),
      accountId: resolveAccountId(rawItem.accountId, `${rawItem.source || ''} ${note}`),
      date,
      source: rawItem.source || '自動匯入',
      createdAt: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
    });
    return true;
  }

  function renderPendingBanner() {
    const banner = $('pendingBanner');
    if (!banner) return;
    const count = data.pendingInbox.length;
    if (count === 0) {
      banner.classList.add('hidden');
      return;
    }
    const total = data.pendingInbox.reduce((s, p) => s + Number(p.amount), 0);
    $('pendingBannerTitle').textContent = `有 ${count} 筆自動捕捉的消費待確認（合計 ${formatMoney(total)}）`;
    $('pendingBannerSub').textContent = '已安全排隊保存，不會互相覆蓋，有空時點開一次核對即可';
    banner.classList.remove('hidden');
  }

  function getMacroDroidUrl() {
    const baseOrigin = /^https?:/.test(location.protocol)
      ? `${location.origin}${location.pathname}`
      : 'https://white345200.github.io/flow-ledger/';
    return `${baseOrigin}?queue=1&source={not_app_name}&text={not_title}%20{not_text}`;
  }

  function renderInboxModal() {
    const listEl = $('inboxList');
    $('macroUrlPreview').value = getMacroDroidUrl();

    const items = data.pendingInbox || [];
    $('approveAllInboxBtn').disabled = items.length === 0;
    if (items.length === 0) {
      listEl.innerHTML = '<p class="modal-hint">目前沒有待確認的自動捕捉通知。可以點上方「🧪 模擬 2 筆通知」體驗排隊效果！</p>';
      return;
    }

    const expCats = getCategories('expense');
    listEl.innerHTML = items
      .map((item) => {
        const catOpts = expCats
          .map((c) => `<option value="${c.id}" ${c.id === item.category ? 'selected' : ''}>${c.icon} ${escapeHtml(c.name)}</option>`)
          .join('');
        const accOpts = data.accounts
          .map((a) => `<option value="${a.id}" ${a.id === item.accountId ? 'selected' : ''}>${a.icon} ${escapeHtml(a.name)}</option>`)
          .join('');
        return `
          <div class="inbox-item" data-pend-id="${escapeHtml(item.id)}">
            <div class="inbox-item-top">
              <div>
                <strong>${escapeHtml(item.note)}</strong>
                <div class="account-meta">${escapeHtml(item.date)} ${escapeHtml(item.createdAt || '')} · 來源：${escapeHtml(item.source)}</div>
              </div>
              <strong class="text-expense">${formatMoney(item.amount)}</strong>
            </div>
            <div class="inbox-item-controls">
              <select class="pend-cat-sel" aria-label="選擇分類">${catOpts}</select>
              <select class="pend-acc-sel" aria-label="選擇帳戶">${accOpts}</select>
              <div class="row-actions">
                <button type="button" class="btn btn-sm btn-primary approve-pend-btn">✓ 入帳</button>
                <button type="button" class="action-link delete dismiss-pend-btn">略過</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function switchHelpTab(tab) {
    document.querySelectorAll('[data-help-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.helpTab === tab);
    });
    $('helpTabMacro').classList.toggle('hidden', tab !== 'macro');
    $('helpTabBasics').classList.toggle('hidden', tab !== 'basics');
    $('helpTabInvoice').classList.toggle('hidden', tab !== 'invoice');
    $('helpTabSync').classList.toggle('hidden', tab !== 'sync');
  }

  function openHelpModal(tab = 'macro') {
    $('helpMacroUrlInput').value = getMacroDroidUrl();
    switchHelpTab(tab);
    openModal('helpModal');
  }

  function openInboxModal() {
    renderInboxModal();
    openModal('inboxModal');
  }

  function approvePendingItem(pendId) {
    const idx = data.pendingInbox.findIndex((p) => p.id === pendId);
    if (idx < 0) return false;
    const item = data.pendingInbox[idx];
    data.transactions.push({
      id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'expense',
      amount: Number(item.amount),
      category: item.category,
      accountId: item.accountId,
      date: item.date,
      note: item.note,
      tags: ['#自動匯入'],
    });
    data.pendingInbox.splice(idx, 1);
    return true;
  }

  function approveAllPending() {
    const count = data.pendingInbox.length;
    if (count === 0) return;
    while (data.pendingInbox.length > 0) {
      approvePendingItem(data.pendingInbox[0].id);
    }
    saveData();
    renderInboxModal();
    renderAll();
    showToast(`✅ 已確認並入帳全部 ${count} 筆自動捕捉紀錄`);
  }

  function handleIncomingUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const isQueue = params.get('queue') === '1';
    const isAuto = params.get('auto') === '1';
    const isQuick = params.get('quickAdd') === '1';
    if (!isQueue && !isAuto && !isQuick) return;

    const rawText = (params.get('text') || params.get('note') || '').trim();
    const rawAmt = params.get('amount');
    const amount = rawAmt ? evalAmountExpr(rawAmt.replace(/[^\d+\-*/().]/g, '')) : extractAmountFromNotification(rawText);
    const source = (params.get('source') || '手機通知').trim();
    const date = /^\d{4}-\d{2}-\d{2}$/.test(params.get('date') || '') ? params.get('date') : getTodayStr();
    const accountHint = params.get('account') || '';
    const categoryHint = params.get('category') || '';

    // Clean query string immediately so refresh doesn't duplicate
    try {
      history.replaceState(null, '', window.location.pathname);
    } catch (_) {}

    if (!amount || amount <= 0) {
      showToast('⚠️ 通知中未偵測到有效金額，已略過');
      return;
    }

    const note = rawText || `${source} 消費`;
    const category = categoryHint || guessCategoryFromText(note);
    const accountId = resolveAccountId(accountHint, `${source} ${note}`);

    if (isQueue) {
      const added = enqueuePendingItem({ amount, note, category, accountId, date, source });
      if (added) {
        saveData();
        renderAll();
        showToast(`📥 已安全排隊進待確認區：${formatMoney(amount)}（${note.slice(0, 18)}）`);
      } else {
        showToast('ℹ️ 此筆通知已存在，已自動防重複略過');
      }
    } else if (isAuto) {
      const newId = `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      data.transactions.push({
        id: newId,
        type: 'expense',
        amount,
        category,
        accountId,
        date,
        note,
        tags: ['#自動匯入'],
      });
      saveData();
      uiState.selectedMonth = date.slice(0, 7);
      uiState.allTime = false;
      syncControls();
      renderAll();
      showToast(`⚡ 已自動入帳：${formatMoney(amount)}`, () => {
        data.transactions = data.transactions.filter((t) => t.id !== newId);
        saveData();
        renderAll();
        showToast('已復原自動入帳紀錄');
      });
    } else if (isQuick) {
      openTxModal(null, {
        title: `來自 ${source} 的快速記帳`,
        type: 'expense',
        amount,
        date,
        category,
        accountId,
        note,
      });
    }
  }

  // ================= Modals: Budgets, Accounts, Presets, Recurring, Custom Categories, Cloud Sync =================
  function renderCustomCategoriesManager() {
    const el = $('customCategoryList');
    const expCustom = data.customCategories?.expense || [];
    const incCustom = data.customCategories?.income || [];
    const combined = [
      ...expCustom.map((c) => ({ ...c, type: 'expense' })),
      ...incCustom.map((c) => ({ ...c, type: 'income' })),
    ];
    if (combined.length === 0) {
      el.innerHTML = '<p class="modal-hint">目前尚未建立自訂分類（內建分類已預設啟用），可在下方新增您的專屬分類。</p>';
      return;
    }
    el.innerHTML = combined
      .map(
        (c) => `
          <div class="mgr-row">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="donut-color" style="background:${escapeHtml(c.color)}"></span>
              <strong>${escapeHtml(c.icon)} ${escapeHtml(c.name)}</strong>
              <span class="kind-tag">${c.type === 'income' ? '收入' : '支出'}</span>
            </div>
            <button type="button" class="action-link delete del-cat-btn" data-cat-type="${c.type}" data-cat-id="${escapeHtml(c.id)}">刪除</button>
          </div>
        `
      )
      .join('');
  }

  function openCategoriesModal() {
    renderCustomCategoriesManager();
    openModal('categoriesModal');
  }

  function loadGistConfig() {
    try {
      return JSON.parse(localStorage.getItem(GIST_CFG_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveGistConfig(cfg) {
    localStorage.setItem(GIST_CFG_KEY, JSON.stringify(cfg));
  }

  function initDataModalCloudFields() {
    const cfg = loadGistConfig();
    if ($('gistTokenInput')) $('gistTokenInput').value = cfg.token || '';
    if ($('gistIdInput')) $('gistIdInput').value = cfg.gistId || '';
    if ($('gistStatusText')) {
      $('gistStatusText').textContent = cfg.lastSync ? `上次同步時間：${cfg.lastSync}` : '尚未進行雲端同步';
    }
  }

  async function uploadToGist() {
    const token = $('gistTokenInput').value.trim();
    let gistId = $('gistIdInput').value.trim();
    if (!token) {
      alert('請先輸入具有 gist 權限的 GitHub Personal Access Token。');
      return;
    }
    $('gistStatusText').textContent = '⏳ 正在上傳至私有 GitHub Gist...';
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      };
      const payload = {
        description: 'FlowLedger Personal Accounting Private Backup',
        public: false,
        files: {
          'flowledger-data.json': { content: JSON.stringify(data, null, 2) },
        },
      };
      const url = gistId ? `https://api.github.com/gists/${encodeURIComponent(gistId)}` : 'https://api.github.com/gists';
      const method = gistId ? 'PATCH' : 'POST';
      const res = await fetch(url, { method, headers, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const result = await res.json();
      gistId = result.id;
      const nowStr = new Date().toLocaleString('zh-TW');
      $('gistIdInput').value = gistId;
      saveGistConfig({ token, gistId, lastSync: nowStr });
      $('gistStatusText').textContent = `✅ 上傳成功（${nowStr}）· Gist ID: ${gistId}`;
      showToast('☁️ 已上傳同步至私有 GitHub Gist');
    } catch (err) {
      $('gistStatusText').textContent = `❌ 上傳失敗：請確認 Token 權限包含 gist（${err.message}）`;
    }
  }

  async function downloadFromGist() {
    const token = $('gistTokenInput').value.trim();
    let gistId = $('gistIdInput').value.trim();
    if (!token) {
      alert('請先輸入 GitHub Personal Access Token。');
      return;
    }
    $('gistStatusText').textContent = '⏳ 正在從私有 GitHub Gist 下載...';
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      };
      if (!gistId) {
        const listRes = await fetch('https://api.github.com/gists?per_page=30', { headers });
        if (!listRes.ok) throw new Error(`HTTP ${listRes.status}`);
        const list = await listRes.json();
        const found = list.find((g) => g.files && g.files['flowledger-data.json']);
        if (!found) throw new Error('找不到 flowledger-data.json 備份，請先於另一台裝置上傳');
        gistId = found.id;
      }
      const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const gist = await res.json();
      const fileObj = gist.files && gist.files['flowledger-data.json'];
      if (!fileObj || !fileObj.content) throw new Error('Gist 中無有效資料');
      const parsed = JSON.parse(fileObj.content);
      if (!parsed || !Array.isArray(parsed.transactions)) throw new Error('資料格式不正確');

      data = normalizeData(parsed);
      saveData();
      const nowStr = new Date().toLocaleString('zh-TW');
      $('gistIdInput').value = gistId;
      saveGistConfig({ token, gistId, lastSync: nowStr });
      $('gistStatusText').textContent = `✅ 已還原 ${data.transactions.length} 筆紀錄（${nowStr}）`;
      uiState.selectedMonth = getInitialMonth(data.transactions);
      uiState.allTime = false;
      syncControls();
      renderAll();
      showToast(`☁️ 已從雲端同步 ${data.transactions.length} 筆紀錄`);
    } catch (err) {
      $('gistStatusText').textContent = `❌ 下載失敗：${err.message}`;
    }
  }

  function openBudgetModal() {
    $('budgetFields').innerHTML = getCategories('expense')
      .map(
        (cat) => `
          <label class="field">
            <span>${cat.icon} ${escapeHtml(cat.name)}</span>
            <input type="number" min="0" step="100" name="budget_${cat.id}" value="${Number((data.budgets && data.budgets[cat.id]) || 0)}" />
          </label>
        `
      )
      .join('');
    openModal('budgetModal');
  }

  function renderAccountManagerRows() {
    $('accountFields').innerHTML = data.accounts
      .map((acc) => {
        const isCard = acc.kind === 'card';
        const initDisplay = isCard ? Math.abs(Number(acc.initialBalance || 0)) : Number(acc.initialBalance || 0);
        const kindLabel = KIND_META[acc.kind]?.label || '帳戶';
        return `
          <div class="mgr-row">
            <div class="mgr-row-inputs">
              <label class="field">
                <span>${acc.icon} 名稱 (${kindLabel})</span>
                <input type="text" name="name_${acc.id}" value="${escapeHtml(acc.name)}" required />
              </label>
              <label class="field">
                <span>${isCard ? '開帳未繳卡費' : '開帳初始餘額'}</span>
                <input type="number" step="1" name="init_${acc.id}" value="${initDisplay}" />
              </label>
              <button type="button" class="action-link delete del-acc-btn" data-acc-id="${escapeHtml(acc.id)}" title="刪除帳戶">刪除</button>
            </div>
            ${
              isCard
                ? `<label class="field" style="width:140px;"><span>每月結帳日</span><input type="number" min="1" max="28" name="bill_${acc.id}" value="${acc.billingDay || 15}" /></label>`
                : ''
            }
          </div>
        `;
      })
      .join('');
  }

  function openAccountsModal() {
    const hasSample = data.transactions.some((t) => String(t.id).startsWith('tx_2026'));
    const clearBox = $('openingClearTx');
    if (clearBox) {
      clearBox.checked = hasSample;
      $('openingClearHint').textContent = hasSample
        ? '偵測到目前為範例資料，建議勾選此項以清除示範紀錄，直接用下方金額正式開帳。'
        : `目前共有 ${data.transactions.length} 筆交易；若只想微調初始餘額，請不要勾選此項。`;
    }
    renderAccountManagerRows();
    openModal('accountsModal');
  }

  function renderPresetManager() {
    const el = $('presetManagerList');
    if (data.presets.length === 0) {
      el.innerHTML = '<p class="modal-hint">目前沒有任何快選項目。</p>';
      return;
    }
    const accMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));
    el.innerHTML = data.presets
      .map((p) => {
        const cat = getCategoryMeta(p.category).name;
        const acc = accMap[p.accountId]?.name || p.accountId;
        return `
          <div class="mgr-row">
            <div>
              <strong>${escapeHtml(p.icon)} ${escapeHtml(p.label)}</strong>
              <span class="account-meta"> · ${formatMoney(p.amount)} · ${escapeHtml(cat)} · ${escapeHtml(acc)}</span>
            </div>
            <button type="button" class="action-link delete del-preset-btn" data-preset-id="${escapeHtml(p.id)}">刪除</button>
          </div>
        `;
      })
      .join('');
  }

  function openPresetsModal() {
    populateStaticFilters();
    renderPresetManager();
    openModal('presetsModal');
  }

  function populateRecCategories() {
    const type = $('newRecType').value;
    const list = getCategories(type);
    $('newRecCategory').innerHTML = list.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
  }

  function isRecurringApplied(recId, ym) {
    return data.transactions.some((t) => t.recurringId === recId && t.date.startsWith(ym));
  }

  function applyRecurringItem(rec, ym) {
    if (isRecurringApplied(rec.id, ym)) return false;
    const [y, m] = ym.split('-').map(Number);
    const maxDay = new Date(y, m, 0).getDate();
    const day = String(Math.min(maxDay, Math.max(1, Number(rec.day || 1)))).padStart(2, '0');
    data.transactions.push({
      id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: rec.type,
      amount: Number(rec.amount),
      category: rec.category,
      accountId: rec.accountId,
      date: `${ym}-${day}`,
      note: rec.note || rec.name,
      recurringId: rec.id,
    });
    return true;
  }

  function renderRecurringModal() {
    const ym = uiState.selectedMonth;
    $('recurringMonthHint').textContent = `檢視月份：${formatMonthLabel(ym)}（已入帳項目不會重複建立）`;
    const listEl = $('recurringList');
    if (data.recurring.length === 0) {
      listEl.innerHTML = '<p class="modal-hint">尚無週期性收支項目，可在下方新增。</p>';
      return;
    }
    const accMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));
    listEl.innerHTML = data.recurring
      .map((rec) => {
        const done = isRecurringApplied(rec.id, ym);
        const cat = getCategoryMeta(rec.category);
        const acc = accMap[rec.accountId]?.name || rec.accountId;
        const amtCls = rec.type === 'income' ? 'text-income' : 'text-expense';
        return `
          <div class="mgr-row">
            <div>
              <strong>${cat.icon} ${escapeHtml(rec.name)}</strong>
              <span class="tx-amount ${amtCls}" style="margin-left:6px;">${formatMoney(rec.type === 'income' ? rec.amount : -rec.amount, true)}</span>
              <div class="account-meta">每月 ${rec.day} 號 · ${escapeHtml(acc)}</div>
            </div>
            <div class="row-actions">
              ${
                done
                  ? '<span class="rec-badge-done">本月已入帳</span>'
                  : `<button type="button" class="btn btn-sm btn-primary apply-rec-btn" data-rec-id="${escapeHtml(rec.id)}">入帳</button>`
              }
              <button type="button" class="action-link delete del-rec-btn" data-rec-id="${escapeHtml(rec.id)}">刪除</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openRecurringModal() {
    populateStaticFilters();
    populateRecCategories();
    renderRecurringModal();
    openModal('recurringModal');
  }

  // Export / Import
  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJson() {
    downloadFile(JSON.stringify(data, null, 2), `flowledger-backup-${getTodayStr()}.json`, 'application/json');
    showToast('已匯出 JSON 完整備份');
  }

  function exportCsv(customList = null, prefix = 'flowledger-transactions') {
    const accountMap = Object.fromEntries(data.accounts.map((a) => [a.id, a.name]));
    const headers = ['日期', '類型', '分類', '轉出/帳戶', '轉入帳戶', '金額', '發票號碼', '備註'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const source = Array.isArray(customList) ? customList : [...data.transactions].sort((a, b) => b.date.localeCompare(a.date));
    const rows = source.map((t) => [
      t.date,
      t.type === 'income' ? '收入' : t.type === 'transfer' ? '轉帳' : '支出',
      getCategoryMeta(t.category).name,
      accountMap[t.accountId] || t.accountId,
      t.toAccountId ? accountMap[t.toAccountId] || t.toAccountId : '',
      t.type === 'expense' ? -t.amount : t.amount,
      t.invoiceNo || '',
      t.note || '',
    ]);
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
    downloadFile(csv, `${prefix}-${getTodayStr()}.csv`, 'text/csv;charset=utf-8');
    showToast(`已匯出 ${source.length} 筆 CSV 報表`);
  }

  function handleImportJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.accounts)) {
          throw new Error('JSON 格式不符');
        }
        data = normalizeData(parsed);
        saveData();
        uiState.selectedMonth = getInitialMonth(data.transactions);
        uiState.allTime = false;
        syncControls();
        renderAll();
        closeModal('dataModal');
        showToast(`已成功匯入 ${data.transactions.length} 筆紀錄`);
      } catch (err) {
        alert('匯入失敗：請確認選擇的是正確的 FlowLedger JSON 資料檔。');
      }
    };
    reader.readAsText(file);
  }

  // ================= Event Bindings =================
  function bindEvents() {
    $('prevMonthBtn').addEventListener('click', () => {
      uiState.selectedMonth = shiftMonth(uiState.selectedMonth, -1);
      uiState.allTime = false;
      syncControls();
      renderAll();
    });

    $('nextMonthBtn').addEventListener('click', () => {
      uiState.selectedMonth = shiftMonth(uiState.selectedMonth, 1);
      uiState.allTime = false;
      syncControls();
      renderAll();
    });

    $('monthPicker').addEventListener('change', (e) => {
      if (e.target.value) {
        uiState.selectedMonth = e.target.value;
        uiState.allTime = false;
        syncControls();
        renderAll();
      }
    });

    $('allTimeToggle').addEventListener('click', () => {
      uiState.allTime = !uiState.allTime;
      syncControls();
      renderAll();
    });

    $('themeToggleBtn').addEventListener('click', () => {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    $('privacyToggleBtn').addEventListener('click', () => {
      uiState.privacyMode = !uiState.privacyMode;
      localStorage.setItem(PRIVACY_KEY, uiState.privacyMode ? '1' : '0');
      syncControls();
      renderAll();
      showToast(uiState.privacyMode ? '🙈 已開啟隱私遮罩模式' : '👁️ 已關閉隱私遮罩模式');
    });

    $('openAddTxBtn').addEventListener('click', () => openTxModal(null));
    $('mobileFabBtn').addEventListener('click', () => openTxModal(null));
    $('openOpeningBtn').addEventListener('click', openAccountsModal);
    $('openCategoriesBtn').addEventListener('click', openCategoriesModal);
    $('openCategoriesFromDataBtn').addEventListener('click', () => {
      closeModal('dataModal', true);
      navStack = navStack.filter((l) => !(l.type === 'modal' && l.id === 'dataModal'));
      openCategoriesModal();
    });
    $('openInboxFromDataBtn').addEventListener('click', () => {
      closeModal('dataModal', true);
      navStack = navStack.filter((l) => !(l.type === 'modal' && l.id === 'dataModal'));
      openInboxModal();
    });
    $('openInboxBtn').addEventListener('click', openInboxModal);
    $('openHelpBtn').addEventListener('click', () => openHelpModal('macro'));
    document.querySelectorAll('[data-help-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchHelpTab(btn.dataset.helpTab));
    });
    $('helpCopyMacroUrlBtn').addEventListener('click', async () => {
      const val = $('helpMacroUrlInput').value;
      try {
        await navigator.clipboard.writeText(val);
        showToast('📋 已複製 MacroDroid 專用網址');
      } catch (_) {
        $('helpMacroUrlInput').select();
        document.execCommand('copy');
        showToast('📋 已複製 MacroDroid 專用網址');
      }
    });
    $('helpOpenInboxBtn').addEventListener('click', () => {
      closeModal('helpModal', true);
      navStack = navStack.filter((l) => !(l.type === 'modal' && l.id === 'helpModal'));
      openInboxModal();
    });
    $('helpSimInboxBtn').addEventListener('click', () => {
      const a = enqueuePendingItem({ amount: 115, note: 'LINE Pay 已付款 NT$115 路易莎咖啡', source: 'LINE Pay' });
      const b = enqueuePendingItem({ amount: 245, note: '發票存摺新發票：7-11 消費 245 元', source: '發票存摺' });
      if (a || b) {
        saveData();
        renderAll();
      }
      closeModal('helpModal', true);
      navStack = navStack.filter((l) => !(l.type === 'modal' && l.id === 'helpModal'));
      openInboxModal();
      showToast('🧪 已模擬 2 筆消費通知進待確認區');
    });
    $('approveAllBannerBtn').addEventListener('click', approveAllPending);
    $('approveAllInboxBtn').addEventListener('click', () => {
      approveAllPending();
      if (data.pendingInbox.length === 0) closeModal('inboxModal');
    });
    $('simulateInboxBtn').addEventListener('click', () => {
      const a = enqueuePendingItem({ amount: 115, note: 'LINE Pay 已付款 NT$115 路易莎咖啡', source: 'LINE Pay' });
      const b = enqueuePendingItem({ amount: 245, note: '發票存摺新發票：7-11 消費 245 元', source: '發票存摺' });
      if (a || b) {
        saveData();
        renderInboxModal();
        renderAll();
        showToast('🧪 已模擬加入 2 筆通知到待確認區');
      } else {
        showToast('範例通知已在待確認區中（已自動防重複）');
      }
    });
    $('copyMacroUrlBtn').addEventListener('click', async () => {
      const val = $('macroUrlPreview').value;
      try {
        await navigator.clipboard.writeText(val);
        showToast('📋 已複製 MacroDroid 專用網址');
      } catch (_) {
        $('macroUrlPreview').select();
        document.execCommand('copy');
        showToast('📋 已複製 MacroDroid 專用網址');
      }
    });
    $('inboxList').addEventListener('change', (e) => {
      const row = e.target.closest('.inbox-item');
      if (!row) return;
      const item = data.pendingInbox.find((p) => p.id === row.dataset.pendId);
      if (!item) return;
      if (e.target.classList.contains('pend-cat-sel')) item.category = e.target.value;
      if (e.target.classList.contains('pend-acc-sel')) item.accountId = e.target.value;
      saveData();
    });
    $('inboxList').addEventListener('click', (e) => {
      const row = e.target.closest('.inbox-item');
      if (!row) return;
      const id = row.dataset.pendId;
      if (e.target.closest('.approve-pend-btn')) {
        if (approvePendingItem(id)) {
          saveData();
          renderInboxModal();
          renderAll();
          showToast('✓ 已確認入帳');
        }
      } else if (e.target.closest('.dismiss-pend-btn')) {
        data.pendingInbox = data.pendingInbox.filter((p) => p.id !== id);
        saveData();
        renderInboxModal();
        renderAll();
        showToast('已略過該筆通知');
      }
    });
    $('quickTransferBtn').addEventListener('click', () => openTxModal(null, { title: '帳戶轉帳 / 領現 / 繳卡費', type: 'transfer' }));
    $('openScannerBtn').addEventListener('click', () => {
      populateStaticFilters();
      renderCarrierBarcode();
      $('parsedInvoiceCard').classList.add('hidden');
      $('csvPreviewBox').classList.add('hidden');
      switchInvoiceTab(data.carrierCode ? 'carrier' : 'csv');
      openModal('scannerModal');
    });
    $('openRecurringBtn').addEventListener('click', openRecurringModal);
    $('managePresetsBtn').addEventListener('click', openPresetsModal);
    $('editBudgetBtn').addEventListener('click', openBudgetModal);
    $('editAccountsBtn').addEventListener('click', openAccountsModal);
    $('dataModalBtn').addEventListener('click', () => {
      initDataModalCloudFields();
      openModal('dataModal');
    });
    $('gistUploadBtn').addEventListener('click', uploadToGist);
    $('gistDownloadBtn').addEventListener('click', downloadFromGist);

    $('quickModeToggle').addEventListener('click', () => {
      uiState.quickInstant = !uiState.quickInstant;
      syncControls();
      showToast(uiState.quickInstant ? '快選模式：點一下直接入帳' : '快選模式：點選後開啟表單微調');
    });

    // Quick preset click
    $('presetList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-id]');
      if (!btn) return;
      const preset = data.presets.find((p) => p.id === btn.dataset.presetId);
      if (!preset) return;
      const todayStr = getTodayStr();
      const targetDate = todayStr.startsWith(uiState.selectedMonth) ? todayStr : `${uiState.selectedMonth}-01`;

      if (uiState.quickInstant) {
        const newId = `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        data.transactions.push({
          id: newId,
          type: preset.type || 'expense',
          amount: Number(preset.amount),
          category: preset.category,
          accountId: data.accounts.some((a) => a.id === preset.accountId) ? preset.accountId : data.accounts[0].id,
          date: targetDate,
          note: preset.note || preset.label,
        });
        saveData();
        renderAll();
        showToast(`⚡ 已快選入帳：${preset.icon} ${preset.label} ${formatMoney(preset.amount)}`, () => {
          data.transactions = data.transactions.filter((t) => t.id !== newId);
          saveData();
          renderAll();
          showToast('已復原剛剛的快選紀錄');
        });
      } else {
        openTxModal(null, {
          title: `快選微調：${preset.icon} ${preset.label}`,
          type: preset.type || 'expense',
          amount: preset.amount,
          category: preset.category,
          accountId: preset.accountId,
          date: targetDate,
          note: preset.note || preset.label,
        });
      }
    });

    // Account card actions (View Ledger / Pay Card)
    $('accountList').addEventListener('click', (e) => {
      const ledgerBtn = e.target.closest('.ledger-btn');
      if (ledgerBtn) {
        uiState.filterAccount = ledgerBtn.dataset.accId;
        $('filterAccount').value = uiState.filterAccount;
        renderTransactions();
        $('transactionsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
        const acc = data.accounts.find((a) => a.id === uiState.filterAccount);
        showToast(`已切換至「${acc?.name || ''}」帳本流水帳`);
        return;
      }
      const payBtn = e.target.closest('.pay-btn');
      if (payBtn) {
        const cardId = payBtn.dataset.payCard;
        const amt = Number(payBtn.dataset.payAmt || 0);
        const bankAcc = data.accounts.find((a) => a.kind === 'bank') || data.accounts.find((a) => a.id !== cardId);
        const cardAcc = data.accounts.find((a) => a.id === cardId);
        openTxModal(null, {
          title: `繳清 ${cardAcc?.name || '信用卡'} 卡費`,
          type: 'transfer',
          amount: amt,
          accountId: bankAcc?.id || data.accounts[0].id,
          toAccountId: cardId,
          note: `繳${cardAcc?.name || '信用卡'}卡費`,
        });
      }
    });

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.trendMode = btn.dataset.trend;
        syncControls();
        renderTrendChart();
      });
    });

    // Filters
    $('searchInput').addEventListener('input', (e) => { uiState.search = e.target.value; renderTransactions(); });
    $('filterType').addEventListener('change', (e) => { uiState.filterType = e.target.value; renderTransactions(); });
    $('filterCategory').addEventListener('change', (e) => {
      uiState.filterCategory = e.target.value;
      uiState.selectedCategories = [];
      renderAdvFilterChips();
      renderTransactions();
    });
    $('filterAccount').addEventListener('change', (e) => {
      uiState.filterAccount = e.target.value;
      uiState.selectedAccounts = [];
      renderAdvFilterChips();
      renderTransactions();
    });
    $('sortBy').addEventListener('change', (e) => { uiState.sortBy = e.target.value; renderTransactions(); });

    // Advanced custom filters
    $('toggleAdvFilterBtn').addEventListener('click', () => {
      uiState.advOpen = !uiState.advOpen;
      $('advFilterPanel').classList.toggle('hidden', !uiState.advOpen);
      if (uiState.advOpen) {
        pushNavLayer({ type: 'advFilter' });
      } else {
        popNavLayerSilently((l) => l.type === 'advFilter');
      }
    });
    $('filterDateFrom').addEventListener('change', (e) => { uiState.dateFrom = e.target.value; renderTransactions(); });
    $('filterDateTo').addEventListener('change', (e) => { uiState.dateTo = e.target.value; renderTransactions(); });
    $('filterMinAmount').addEventListener('input', (e) => { uiState.minAmount = e.target.value; renderTransactions(); });
    $('filterMaxAmount').addEventListener('input', (e) => { uiState.maxAmount = e.target.value; renderTransactions(); });
    $('filterInvoiceOnly').addEventListener('change', (e) => { uiState.invoiceOnly = e.target.checked; renderTransactions(); });

    document.querySelectorAll('[data-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const range = btn.dataset.range;
        const today = new Date();
        const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        if (range === 'all') {
          uiState.dateFrom = '';
          uiState.dateTo = '';
          uiState.allTime = true;
          syncControls();
        } else {
          const from = new Date(today);
          if (range === '7d') from.setDate(today.getDate() - 6);
          else if (range === '30d') from.setDate(today.getDate() - 29);
          else if (range === '3m') from.setMonth(today.getMonth() - 3);
          else if (range === 'ytd') { from.setMonth(0); from.setDate(1); }
          uiState.dateFrom = fmt(from);
          uiState.dateTo = fmt(today);
        }
        $('filterDateFrom').value = uiState.dateFrom;
        $('filterDateTo').value = uiState.dateTo;
        renderTransactions();
      });
    });

    $('advCategoryChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-adv-cat]');
      if (!btn) return;
      const id = btn.dataset.advCat;
      if (uiState.selectedCategories.includes(id)) {
        uiState.selectedCategories = uiState.selectedCategories.filter((c) => c !== id);
      } else {
        uiState.selectedCategories.push(id);
      }
      uiState.filterCategory = 'all';
      $('filterCategory').value = 'all';
      renderAdvFilterChips();
      renderTransactions();
    });

    $('advAccountChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-adv-acc]');
      if (!btn) return;
      const id = btn.dataset.advAcc;
      if (uiState.selectedAccounts.includes(id)) {
        uiState.selectedAccounts = uiState.selectedAccounts.filter((a) => a !== id);
      } else {
        uiState.selectedAccounts.push(id);
      }
      uiState.filterAccount = 'all';
      $('filterAccount').value = 'all';
      renderAdvFilterChips();
      renderTransactions();
    });

    $('activeFilterBar').addEventListener('click', (e) => {
      if (e.target.id === 'inlineResetFiltersBtn') {
        resetAllFilters();
        return;
      }
      const btn = e.target.closest('[data-clear-tag]');
      if (!btn) return;
      const key = btn.dataset.clearTag;
      if (key === 'date') { uiState.dateFrom = ''; uiState.dateTo = ''; $('filterDateFrom').value = ''; $('filterDateTo').value = ''; }
      else if (key === 'amount') { uiState.minAmount = ''; uiState.maxAmount = ''; $('filterMinAmount').value = ''; $('filterMaxAmount').value = ''; }
      else if (key === 'invoice') { uiState.invoiceOnly = false; $('filterInvoiceOnly').checked = false; }
      else if (key === 'cats') { uiState.selectedCategories = []; renderAdvFilterChips(); }
      else if (key === 'accs') { uiState.selectedAccounts = []; renderAdvFilterChips(); }
      renderTransactions();
    });

    $('resetFiltersBtn').addEventListener('click', () => {
      resetAllFilters();
      showToast('已重設全部篩選條件');
    });

    $('exportFilteredCsvBtn').addEventListener('click', () => {
      const list = getFilteredTransactions();
      if (list.length === 0) {
        showToast('目前篩選條件下沒有可匯出的資料');
        return;
      }
      exportCsv(list, 'flowledger-filtered');
    });

    // Table actions & tag click
    $('txTableBody').addEventListener('click', (e) => {
      const tagChip = e.target.closest('[data-tag-click]');
      if (tagChip) {
        const tg = tagChip.dataset.tagClick;
        uiState.search = tg;
        $('searchInput').value = tg;
        renderTransactions();
        showToast(`已篩選標籤 ${tg}`);
        return;
      }
      const btn = e.target.closest('button[data-id]');
      if (!btn) return;
      const tx = data.transactions.find((t) => t.id === btn.dataset.id);
      if (!tx) return;
      if (btn.classList.contains('edit')) {
        openTxModal(tx);
      } else if (btn.classList.contains('delete')) {
        const snapshot = clone(tx);
        data.transactions = data.transactions.filter((t) => t.id !== tx.id);
        saveData();
        renderAll();
        showToast(`已刪除「${tx.note || getCategoryMeta(tx.category).name}」`, () => {
          data.transactions.push(snapshot);
          saveData();
          renderAll();
          showToast('已復原刪除的紀錄');
        });
      }
    });

    // Tx modal calculator & installment visibility
    $('txAmount').addEventListener('input', updateCalcPreview);
    $('txAccount').addEventListener('change', updateInstallmentVisibility);
    document.querySelectorAll('.calc-op').forEach((btn) => {
      btn.addEventListener('click', () => {
        const op = btn.dataset.op;
        const inp = $('txAmount');
        if (op === '=') {
          const val = evalAmountExpr(inp.value);
          if (val !== null) {
            inp.value = String(val);
            updateCalcPreview();
          }
        } else {
          inp.value = `${inp.value}${op}`;
          inp.focus();
          updateCalcPreview();
        }
      });
    });

    // Tx modal
    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.addEventListener('click', () => renderCategoryPicker(btn.dataset.type, null));
    });

    $('categoryPicker').addEventListener('click', (e) => {
      const opt = e.target.closest('.cat-option');
      if (!opt) return;
      uiState.modalSelectedCategory = opt.dataset.cat;
      $('txCategory').value = opt.dataset.cat;
      $('categoryPicker').querySelectorAll('.cat-option').forEach((el) => el.classList.toggle('selected', el === opt));
    });

    $('txForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('txId').value;
      const amount = evalAmountExpr($('txAmount').value);
      const date = $('txDate').value;
      const type = uiState.modalTxType;
      const category = type === 'transfer' ? 'transfer' : $('txCategory').value;
      const accountId = $('txAccount').value;
      const toAccountId = type === 'transfer' ? $('txToAccount').value : undefined;
      const note = $('txNote').value.trim();
      const invoiceNo = $('txInvoiceNo').value.trim() || undefined;
      const rawTags = $('txTags').value.trim();
      const tags = rawTags
        ? rawTags
            .split(/[\s,，]+/)
            .map((s) => s.trim())
            .filter(Boolean)
            .map((s) => (s.startsWith('#') ? s : `#${s}`))
        : [];
      const installments = !id && type === 'expense' ? Math.max(1, Number($('txInstallments').value || 1)) : 1;

      if (!amount || amount <= 0 || !date) {
        alert('請輸入有效金額或正確算式（例如 120+85）。');
        return;
      }
      if (type === 'transfer' && accountId === toAccountId) {
        alert('轉出帳戶與轉入帳戶不可相同！');
        return;
      }

      if (id) {
        const payload = {
          id,
          type,
          amount,
          category,
          accountId,
          ...(toAccountId ? { toAccountId } : {}),
          date,
          note,
          ...(tags.length > 0 ? { tags } : {}),
          ...(invoiceNo ? { invoiceNo } : {}),
        };
        const idx = data.transactions.findIndex((t) => t.id === id);
        if (idx >= 0) data.transactions[idx] = payload;
        showToast('已更新交易紀錄');
      } else if (installments > 1) {
        const baseAmt = Math.floor(amount / installments);
        const remainder = amount - baseAmt * installments;
        for (let i = 0; i < installments; i++) {
          data.transactions.push({
            id: `tx_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
            type: 'expense',
            amount: i === 0 ? baseAmt + remainder : baseAmt,
            category,
            accountId,
            date: shiftDateByMonths(date, i),
            note: `${note || getCategoryMeta(category).name} (第 ${i + 1}/${installments} 期)`,
            ...(tags.length > 0 ? { tags } : {}),
            ...(i === 0 && invoiceNo ? { invoiceNo } : {}),
          });
        }
        uiState.selectedMonth = date.slice(0, 7);
        uiState.allTime = false;
        showToast(`💳 已自動拆為 ${installments} 期分期入帳`);
      } else {
        data.transactions.push({
          id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          type,
          amount,
          category,
          accountId,
          ...(toAccountId ? { toAccountId } : {}),
          date,
          note,
          ...(tags.length > 0 ? { tags } : {}),
          ...(invoiceNo ? { invoiceNo } : {}),
        });
        uiState.selectedMonth = date.slice(0, 7);
        uiState.allTime = false;
        showToast(type === 'transfer' ? '已記錄帳戶轉帳' : '已新增記帳紀錄');
      }

      saveData();
      syncControls();
      renderAll();
      closeModal('txModal');
    });

    // Custom categories manager events
    $('customCategoryList').addEventListener('click', (e) => {
      const btn = e.target.closest('.del-cat-btn');
      if (!btn) return;
      const cType = btn.dataset.catType;
      const cId = btn.dataset.catId;
      data.customCategories[cType] = (data.customCategories[cType] || []).filter((c) => c.id !== cId);
      saveData();
      renderCustomCategoriesManager();
      renderAll();
      showToast('已刪除自訂分類');
    });

    $('addCategoryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const type = $('newCatType').value;
      const name = $('newCatName').value.trim();
      const icon = $('newCatIcon').value.trim() || '🏷️';
      const color = $('newCatColor').value || '#6366f1';
      if (!name) return;
      data.customCategories = data.customCategories || { expense: [], income: [] };
      data.customCategories[type] = data.customCategories[type] || [];
      data.customCategories[type].push({
        id: `cat_${Date.now().toString(36)}`,
        name,
        icon,
        color,
      });
      saveData();
      $('newCatName').value = '';
      renderCustomCategoriesManager();
      if (!$('txModal').classList.contains('hidden')) {
        renderCategoryPicker(uiState.modalTxType, uiState.modalSelectedCategory);
      }
      renderAll();
      showToast(`已新增分類「${icon} ${name}」`);
    });

    // Scanner, Carrier Barcode & Carrier CSV modal events
    document.querySelectorAll('[data-inv-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchInvoiceTab(btn.dataset.invTab));
    });

    $('carrierForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = $('carrierCodeInput').value.trim().toUpperCase();
      if (raw && !/^\/[0-9A-Z.+\-]{7}$/.test(raw)) {
        alert('手機條碼格式應為「/」開頭加上 7 碼大寫英數字或符號（共 8 碼，例如 /AB12345）。');
        return;
      }
      data.carrierCode = raw;
      saveData();
      renderCarrierBarcode();
      showToast(raw ? `已儲存載具條碼 ${raw}` : '已清除載具條碼');
    });

    $('carrierCsvInput').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const buf = await file.arrayBuffer();
        let text = '';
        try {
          text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
        } catch (_) {
          text = new TextDecoder('big5').decode(buf);
        }
        showCsvPreview(parseCarrierCsv(text));
      } catch (err) {
        showCsvPreview([]);
      }
    });

    $('testCarrierCsvBtn').addEventListener('click', () => {
      const sampleCsv = [
        '發票日期,發票號碼,商店名稱,消費金額,明細備註,發票狀態',
        '2026/12/26,CD88123456,統一超商 7-11,135,大杯美式咖啡與茶葉蛋,開立',
        '2026/12/27,CD88123499,台灣高鐵,780,標準車廂車票,開立',
        '2026/12/28,CD88123520,全聯福利中心,428,鮮奶、生鮮蔬果與日用品,開立',
      ].join('\n');
      showCsvPreview(parseCarrierCsv(sampleCsv));
    });

    $('startCameraBtn').addEventListener('click', startCamera);
    $('stopCameraBtn').addEventListener('click', stopCamera);
    $('qrImageInput').addEventListener('change', (e) => {
      decodeQrFromImageFile(e.target.files[0]);
      e.target.value = '';
    });
    $('testInvoiceBtn').addEventListener('click', () => {
      const sampleQr = 'AB123456781151228123400000109000001180000000012345678ABCDEFGHIJKLMNOPQRSTUVWX:**********:2:2:1:精品拿鐵咖啡:1:115:燻雞三明治:1:165';
      showParsedInvoice(parseTaiwanInvoiceQR(sampleQr));
    });
    $('parseManualQrBtn').addEventListener('click', () => {
      showParsedInvoice(parseTaiwanInvoiceQR($('manualQrInput').value));
    });

    // Budgets modal
    $('budgetForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      data.budgets = data.budgets || {};
      getCategories('expense').forEach((cat) => {
        data.budgets[cat.id] = Math.max(0, Number(fd.get(`budget_${cat.id}`) || 0));
      });
      saveData();
      renderBudgets();
      closeModal('budgetModal');
      showToast('已更新月度分類預算');
    });

    // Accounts manager modal
    $('newAccKind').addEventListener('change', (e) => {
      const isCard = e.target.value === 'card';
      $('newAccBillingGroup').classList.toggle('hidden', !isCard);
      $('newAccInitLabel').textContent = isCard ? '開帳前既有未繳卡費 (NT$)' : '開帳初始餘額 (NT$)';
    });

    $('accountsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const shouldClear = $('openingClearTx')?.checked;
      if (shouldClear && data.transactions.length > 0) {
        if (!confirm(`確定要清空目前的 ${data.transactions.length} 筆交易紀錄，並以下方金額作為今日真實餘額正式開帳嗎？`)) {
          return;
        }
        data.transactions = [];
        uiState.selectedMonth = getTodayStr().slice(0, 7);
        uiState.allTime = false;
      }
      data.accounts.forEach((acc) => {
        const newName = String(fd.get(`name_${acc.id}`) || '').trim();
        if (newName) acc.name = newName;
        const initVal = Number(fd.get(`init_${acc.id}`) || 0);
        acc.initialBalance = acc.kind === 'card' ? -Math.abs(initVal) : initVal;
        if (acc.kind === 'card') {
          acc.billingDay = Math.min(28, Math.max(1, Number(fd.get(`bill_${acc.id}`) || 15)));
        }
      });
      saveData();
      syncControls();
      renderAll();
      closeModal('accountsModal');
      showToast(shouldClear ? '🎉 已完成正式開帳，祝記帳順利！' : '已更新開帳與帳戶設定');
    });

    $('accountFields').addEventListener('click', (e) => {
      const btn = e.target.closest('.del-acc-btn');
      if (!btn) return;
      const id = btn.dataset.accId;
      if (data.accounts.length <= 1) {
        alert('至少需保留一個帳戶。');
        return;
      }
      const used = data.transactions.some((t) => t.accountId === id || t.toAccountId === id);
      if (used) {
        alert('此帳戶已有交易紀錄，請先刪除或轉移相關紀錄後再刪除。');
        return;
      }
      data.accounts = data.accounts.filter((a) => a.id !== id);
      saveData();
      renderAccountManagerRows();
      renderAll();
      showToast('已刪除帳戶');
    });

    $('addAccountForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('newAccName').value.trim();
      const kind = $('newAccKind').value;
      const rawInit = Number($('newAccInit').value || 0);
      const billingDay = Number($('newAccBilling').value || 15);
      if (!name) return;
      const meta = KIND_META[kind] || KIND_META.bank;
      data.accounts.push({
        id: `acc_${Date.now().toString(36)}`,
        name,
        kind,
        icon: meta.icon,
        color: meta.color,
        initialBalance: kind === 'card' ? -Math.abs(rawInit) : rawInit,
        ...(kind === 'card' ? { billingDay } : {}),
      });
      saveData();
      $('newAccName').value = '';
      $('newAccInit').value = '0';
      renderAccountManagerRows();
      renderAll();
      showToast(`已新增帳戶「${name}」`);
    });

    // Presets manager
    $('presetManagerList').addEventListener('click', (e) => {
      const btn = e.target.closest('.del-preset-btn');
      if (!btn) return;
      data.presets = data.presets.filter((p) => p.id !== btn.dataset.presetId);
      saveData();
      renderPresetManager();
      renderPresets();
      showToast('已刪除快選項目');
    });

    $('addPresetForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const label = $('newPresetLabel').value.trim();
      const amount = Number($('newPresetAmount').value);
      if (!label || !amount) return;
      data.presets.push({
        id: `pre_${Date.now().toString(36)}`,
        icon: $('newPresetIcon').value.trim() || '⚡',
        label,
        type: 'expense',
        amount,
        category: $('newPresetCategory').value,
        accountId: $('newPresetAccount').value,
        note: label,
      });
      saveData();
      $('newPresetLabel').value = '';
      $('newPresetAmount').value = '';
      renderPresetManager();
      renderPresets();
      showToast(`已新增快選「${label}」`);
    });

    // Recurring modal
    $('newRecType').addEventListener('change', populateRecCategories);

    $('recurringList').addEventListener('click', (e) => {
      const applyBtn = e.target.closest('.apply-rec-btn');
      if (applyBtn) {
        const rec = data.recurring.find((r) => r.id === applyBtn.dataset.recId);
        if (rec && applyRecurringItem(rec, uiState.selectedMonth)) {
          saveData();
          renderRecurringModal();
          renderAll();
          showToast(`已入帳「${rec.name}」`);
        }
        return;
      }
      const delBtn = e.target.closest('.del-rec-btn');
      if (delBtn) {
        data.recurring = data.recurring.filter((r) => r.id !== delBtn.dataset.recId);
        saveData();
        renderRecurringModal();
        showToast('已刪除週期項目');
      }
    });

    $('applyAllRecurringBtn').addEventListener('click', () => {
      let count = 0;
      data.recurring.forEach((rec) => {
        if (applyRecurringItem(rec, uiState.selectedMonth)) count += 1;
      });
      if (count === 0) {
        showToast('本月所有週期項目皆已入帳');
        return;
      }
      saveData();
      renderRecurringModal();
      renderAll();
      showToast(`已一次入帳 ${count} 筆週期帳單`);
    });

    $('addRecurringForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('newRecName').value.trim();
      const amount = Number($('newRecAmount').value);
      if (!name || !amount) return;
      data.recurring.push({
        id: `rec_${Date.now().toString(36)}`,
        name,
        type: $('newRecType').value,
        amount,
        day: Math.min(28, Math.max(1, Number($('newRecDay').value || 5))),
        category: $('newRecCategory').value,
        accountId: $('newRecAccount').value,
        note: name,
      });
      saveData();
      $('newRecName').value = '';
      $('newRecAmount').value = '';
      renderRecurringModal();
      showToast(`已新增週期項目「${name}」`);
    });

    // Data management
    $('exportJsonBtn').addEventListener('click', exportJson);
    $('exportCsvBtn').addEventListener('click', () => exportCsv());
    $('importJsonInput').addEventListener('change', (e) => {
      handleImportJson(e.target.files[0]);
      e.target.value = '';
    });
    $('resetSampleBtn').addEventListener('click', () => {
      if (confirm('確定要恢復為 V2 預設範例資料嗎？目前的本機修改將會被覆蓋。')) {
        data = clone(DEFAULT_DATA);
        saveData();
        uiState.selectedMonth = getInitialMonth(data.transactions);
        uiState.allTime = false;
        syncControls();
        renderAll();
        closeModal('dataModal');
        showToast('已恢復 V2 預設範例資料');
      }
    });
    $('clearDataBtn').addEventListener('click', () => {
      if (confirm('確定要清空所有交易紀錄嗎？建議先匯出 JSON 備份。')) {
        data.transactions = [];
        saveData();
        renderAll();
        closeModal('dataModal');
        showToast('已清空所有交易紀錄');
      }
    });

    // Close modals
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => closeModal(m.id));
        hideTooltip();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.chart-stage') && !e.target.closest('.donut-stage')) {
        hideTooltip();
      }
    });

    // Mobile hardware/gesture Back button support
    window.addEventListener('popstate', () => {
      if (isHandlingPopstate) {
        isHandlingPopstate = false;
        return;
      }
      if (navStack.length === 0) return;
      const top = navStack.pop();
      if (top.type === 'modal') {
        closeModal(top.id, true);
      } else if (top.type === 'advFilter') {
        uiState.advOpen = false;
        $('advFilterPanel').classList.add('hidden');
      }
      hideTooltip();
    });
  }

  // Init
  initTheme();
  syncControls();
  bindEvents();
  renderAll();
  handleIncomingUrlParams();
})();
