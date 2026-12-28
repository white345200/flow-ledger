(() => {
  'use strict';

  const STORAGE_KEY = 'flowledger_data_v1';
  const THEME_KEY = 'flowledger_theme_v1';

  const CATEGORIES = {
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

  const CATEGORY_MAP = [...CATEGORIES.expense, ...CATEGORIES.income].reduce((acc, c) => {
    acc[c.id] = c;
    return acc;
  }, {});

  // Default seed data (mirrors data/sample-data.json for zero-server file:// compatibility)
  const DEFAULT_DATA = {
    version: '1.0',
    currency: 'NT$',
    accounts: [
      { id: 'cash', name: '現金錢包', icon: '💵', initialBalance: 4500, color: '#10b981' },
      { id: 'bank', name: '銀行活存', icon: '🏦', initialBalance: 65000, color: '#3b82f6' },
      { id: 'epay', name: '行動支付 / 信用卡', icon: '💳', initialBalance: 0, color: '#8b5cf6' },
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
    transactions: [
      { id: 'tx_202607_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-07-05', note: '七月份薪資' },
      { id: 'tx_202607_02', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-07-06', note: '房租與管理費' },
      { id: 'tx_202607_03', type: 'expense', amount: 8600, category: 'food', accountId: 'cash', date: '2026-07-18', note: '七月日常餐飲與聚餐' },
      { id: 'tx_202607_04', type: 'expense', amount: 2100, category: 'transport', accountId: 'epay', date: '2026-07-20', note: '通勤月票與計程車' },
      { id: 'tx_202607_05', type: 'expense', amount: 4200, category: 'shopping', accountId: 'epay', date: '2026-07-25', note: '夏季服飾與日用品' },

      { id: 'tx_202608_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-08-05', note: '八月份薪資' },
      { id: 'tx_202608_02', type: 'income', amount: 3200, category: 'investment', accountId: 'bank', date: '2026-08-15', note: 'ETF 現金股利' },
      { id: 'tx_202608_03', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-08-06', note: '房租與管理費' },
      { id: 'tx_202608_04', type: 'expense', amount: 9200, category: 'food', accountId: 'cash', date: '2026-08-19', note: '八月日常飲食與父親節聚餐' },
      { id: 'tx_202608_05', type: 'expense', amount: 3100, category: 'entertainment', accountId: 'epay', date: '2026-08-22', note: '電影、展覽與串流訂閱' },
      { id: 'tx_202608_06', type: 'expense', amount: 1950, category: 'transport', accountId: 'epay', date: '2026-08-26', note: '通勤與高鐵票' },

      { id: 'tx_202609_01', type: 'income', amount: 45000, category: 'salary', accountId: 'bank', date: '2026-09-05', note: '九月份薪資' },
      { id: 'tx_202609_02', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-09-06', note: '房租與水電費' },
      { id: 'tx_202609_03', type: 'expense', amount: 8400, category: 'food', accountId: 'cash', date: '2026-09-16', note: '九月飲食與中秋烤肉' },
      { id: 'tx_202609_04', type: 'expense', amount: 2400, category: 'education', accountId: 'epay', date: '2026-09-21', note: '線上課程與技術書籍' },
      { id: 'tx_202609_05', type: 'expense', amount: 2200, category: 'transport', accountId: 'epay', date: '2026-09-24', note: '通勤與油錢' },

      { id: 'tx_202610_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-10-05', note: '十月份薪資（調薪）' },
      { id: 'tx_202610_02', type: 'income', amount: 6000, category: 'freelance', accountId: 'bank', date: '2026-10-20', note: '週末接案設計費' },
      { id: 'tx_202610_03', type: 'expense', amount: 12200, category: 'housing', accountId: 'bank', date: '2026-10-06', note: '房租與電費' },
      { id: 'tx_202610_04', type: 'expense', amount: 8900, category: 'food', accountId: 'cash', date: '2026-10-15', note: '十月餐飲與咖啡' },
      { id: 'tx_202610_05', type: 'expense', amount: 5600, category: 'shopping', accountId: 'epay', date: '2026-10-24', note: '秋季外套與球鞋' },
      { id: 'tx_202610_06', type: 'expense', amount: 1800, category: 'transport', accountId: 'epay', date: '2026-10-27', note: '通勤與交通費' },

      { id: 'tx_202611_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-11-05', note: '十一月份薪資' },
      { id: 'tx_202611_02', type: 'income', amount: 2800, category: 'investment', accountId: 'bank', date: '2026-11-18', note: '季度配息' },
      { id: 'tx_202611_03', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-11-06', note: '房租與網路費' },
      { id: 'tx_202611_04', type: 'expense', amount: 9100, category: 'food', accountId: 'cash', date: '2026-11-14', note: '十一月日常飲食' },
      { id: 'tx_202611_05', type: 'expense', amount: 6400, category: 'shopping', accountId: 'epay', date: '2026-11-11', note: '雙十一 3C 配件與生活用品' },
      { id: 'tx_202611_06', type: 'expense', amount: 2650, category: 'entertainment', accountId: 'epay', date: '2026-11-23', note: '演唱會門票與遊戲' },
      { id: 'tx_202611_07', type: 'expense', amount: 2050, category: 'transport', accountId: 'epay', date: '2026-11-28', note: '捷運月票與計程車' },

      { id: 'tx_202612_01', type: 'income', amount: 46500, category: 'salary', accountId: 'bank', date: '2026-12-05', note: '十二月份薪資' },
      { id: 'tx_202612_02', type: 'income', amount: 8500, category: 'bonus', accountId: 'bank', date: '2026-12-20', note: '年度績效小獎金' },
      { id: 'tx_202612_03', type: 'expense', amount: 12000, category: 'housing', accountId: 'bank', date: '2026-12-06', note: '十二月房租' },
      { id: 'tx_202612_04', type: 'expense', amount: 890, category: 'housing', accountId: 'bank', date: '2026-12-10', note: '水電與寬頻網路費' },
      { id: 'tx_202612_05', type: 'expense', amount: 1200, category: 'transport', accountId: 'epay', date: '2026-12-02', note: 'TPASS 通勤月票' },
      { id: 'tx_202612_06', type: 'expense', amount: 1450, category: 'food', accountId: 'cash', date: '2026-12-04', note: '首週超市採買與午晚餐' },
      { id: 'tx_202612_07', type: 'expense', amount: 1850, category: 'food', accountId: 'epay', date: '2026-12-09', note: '同事聚餐火鍋' },
      { id: 'tx_202612_08', type: 'expense', amount: 1680, category: 'education', accountId: 'epay', date: '2026-12-12', note: '購買程式設計與理財書籍' },
      { id: 'tx_202612_09', type: 'expense', amount: 2100, category: 'food', accountId: 'cash', date: '2026-12-15', note: '第二週外食與精品咖啡' },
      { id: 'tx_202612_10', type: 'expense', amount: 3290, category: 'shopping', accountId: 'epay', date: '2026-12-17', note: '冬季保暖外套與圍巾' },
      { id: 'tx_202612_11', type: 'expense', amount: 650, category: 'medical', accountId: 'cash', date: '2026-12-18', note: '牙科例行洗牙與保健品' },
      { id: 'tx_202612_12', type: 'expense', amount: 1980, category: 'entertainment', accountId: 'epay', date: '2026-12-21', note: '聖誕交換禮物與電影' },
      { id: 'tx_202612_13', type: 'expense', amount: 2450, category: 'food', accountId: 'epay', date: '2026-12-24', note: '平安夜餐廳大餐' },
      { id: 'tx_202612_14', type: 'expense', amount: 780, category: 'transport', accountId: 'epay', date: '2026-12-25', note: '返鄉高鐵車票' },
      { id: 'tx_202612_15', type: 'expense', amount: 1280, category: 'shopping', accountId: 'epay', date: '2026-12-26', note: '生活日用品補貨' },
      { id: 'tx_202612_16', type: 'expense', amount: 1150, category: 'entertainment', accountId: 'epay', date: '2026-12-27', note: '串流月費與週末桌遊' },
      { id: 'tx_202612_17', type: 'expense', amount: 420, category: 'food', accountId: 'cash', date: '2026-12-28', note: '早午餐與手搖飲' },
    ],
  };

  let data = loadData();
  let uiState = {
    selectedMonth: getInitialMonth(data.transactions),
    allTime: false,
    trendMode: 'monthly',
    search: '',
    filterType: 'all',
    filterCategory: 'all',
    filterAccount: 'all',
    sortBy: 'date_desc',
    modalTxType: 'expense',
    modalSelectedCategory: 'food',
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.accounts)) {
          return parsed;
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

  function formatMoney(num, showSign = false) {
    const abs = Math.abs(Math.round(num)).toLocaleString('zh-TW');
    const prefix = data.currency || 'NT$';
    if (showSign) {
      if (num > 0) return `+${prefix} ${abs}`;
      if (num < 0) return `-${prefix} ${abs}`;
    } else if (num < 0) {
      return `-${prefix} ${abs}`;
    }
    return `${prefix} ${abs}`;
  }

  function formatShortMoney(num) {
    const abs = Math.abs(num);
    if (abs >= 10000) return `${(num / 10000).toFixed(abs % 10000 === 0 ? 0 : 1)}萬`;
    if (abs >= 1000) return `${(num / 1000).toFixed(abs % 1000 === 0 ? 0 : 1)}k`;
    return `${Math.round(num)}`;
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
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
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
    if (x + rect.width > window.innerWidth - 10) {
      x = evt.clientX - rect.width - pad;
    }
    if (y + rect.height > window.innerHeight - 10) {
      y = window.innerHeight - rect.height - 10;
    }
    if (y < 10) y = 10;
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function hideTooltip() {
    tooltipEl.classList.add('hidden');
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(THEME_KEY, theme);
  }

  // Filter helpers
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
      else expense += Number(t.amount);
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
      const target = map[t.accountId];
      if (!target) continue;
      target.txCount += 1;
      target.balance += t.type === 'income' ? Number(t.amount) : -Number(t.amount);
    }
    return Object.values(map);
  }

  // Populate filter dropdowns
  function populateStaticFilters() {
    const catSelect = $('filterCategory');
    const prevCat = catSelect.value;
    catSelect.innerHTML = '<option value="all">全部分類</option>';
    const expGroup = document.createElement('optgroup');
    expGroup.label = '支出分類';
    CATEGORIES.expense.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${c.name}`;
      expGroup.appendChild(opt);
    });
    const incGroup = document.createElement('optgroup');
    incGroup.label = '收入分類';
    CATEGORIES.income.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${c.name}`;
      incGroup.appendChild(opt);
    });
    catSelect.appendChild(expGroup);
    catSelect.appendChild(incGroup);
    catSelect.value = prevCat || 'all';

    const accSelect = $('filterAccount');
    const prevAcc = accSelect.value;
    accSelect.innerHTML = '<option value="all">全部帳戶</option>';
    data.accounts.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = `${a.icon} ${a.name}`;
      accSelect.appendChild(opt);
    });
    accSelect.value = prevAcc || 'all';

    const txAccSelect = $('txAccount');
    txAccSelect.innerHTML = '';
    data.accounts.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = `${a.icon} ${a.name}`;
      txAccSelect.appendChild(opt);
    });
  }

  // Render KPIs
  function renderKPIs() {
    const txs = getPeriodTransactions();
    const stats = summarize(txs);
    const balances = getAccountBalances();
    const totalAssets = balances.reduce((s, a) => s + a.balance, 0);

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
    $('kpiAssetsValue').textContent = formatMoney(totalAssets);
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

  // Render Trend Chart (SVG)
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
      renderMonthlyBarChart(container);
    } else {
      $('trendSubtitle').textContent = `${formatMonthLabel(uiState.selectedMonth)} 每日支出變化趨勢`;
      legendEl.innerHTML = `
        <span class="legend-item"><i class="swatch swatch-expense"></i>每日支出</span>
      `;
      renderDailyAreaChart(container);
    }
  }

  function renderMonthlyBarChart(container) {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const ym = shiftMonth(uiState.selectedMonth, -i);
      const s = summarize(getMonthTransactions(ym));
      months.push({ ym, label: `${Number(ym.slice(5))}月`, ...s });
    }

    const W = 640;
    const H = 250;
    const pad = { top: 20, right: 20, bottom: 34, left: 52 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    const maxVal = Math.max(
      1000,
      ...months.map((m) => Math.max(m.income, m.expense, Math.max(0, m.net)))
    );
    const niceMax = Math.ceil(maxVal / 5000) * 5000 || 5000;
    const yScale = (v) => pad.top + innerH - (Math.max(0, v) / niceMax) * innerH;

    const slotW = innerW / months.length;
    const barW = Math.min(24, slotW * 0.26);

    let gridSvg = '';
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const val = (niceMax / steps) * i;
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
        else daily[d - 1].income += Number(t.amount);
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
        showTooltip(
          `<strong>${d.date}</strong><br/>
           當日支出：${formatMoney(d.expense)}<br/>
           當日收入：${formatMoney(d.income)}`,
          e
        );
      });
      dot.addEventListener('mousemove', moveTooltip);
      dot.addEventListener('mouseleave', () => {
        dot.setAttribute('r', d.expense > 0 ? '4' : '2.5');
        hideTooltip();
      });
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        showTooltip(
          `<strong>${d.date}</strong><br/>
           當日支出：${formatMoney(d.expense)}<br/>
           當日收入：${formatMoney(d.income)}`,
          e
        );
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
        meta: CATEGORY_MAP[id] || { name: id, icon: '📦', color: '#94a3b8' },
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
        showTooltip(
          `<strong>${it.meta.icon} ${escapeHtml(it.meta.name)}</strong><br/>
           金額：${formatMoney(it.amount)}<br/>
           佔比：${it.pct.toFixed(1)}%`,
          evt
        );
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

  // Render Budgets (evaluated for selectedMonth)
  function renderBudgets() {
    const listEl = $('budgetList');
    const monthTxs = getMonthTransactions(uiState.selectedMonth).filter((t) => t.type === 'expense');
    const spentMap = {};
    monthTxs.forEach((t) => {
      spentMap[t.category] = (spentMap[t.category] || 0) + Number(t.amount);
    });

    let totalBudget = 0;
    let totalSpent = 0;

    const rows = CATEGORIES.expense.map((cat) => {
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

  // Render Accounts
  function renderAccounts() {
    const listEl = $('accountList');
    const balances = getAccountBalances();

    listEl.innerHTML = balances
      .map((acc) => {
        const balCls = acc.balance < 0 ? 'text-expense' : '';
        return `
          <div class="account-item">
            <div class="account-left">
              <div class="account-icon" style="border-color:${acc.color}44">${acc.icon}</div>
              <div>
                <div class="account-name">${escapeHtml(acc.name)}</div>
                <div class="account-meta">初始 ${formatMoney(acc.initialBalance)} · 累計 ${acc.txCount} 筆</div>
              </div>
            </div>
            <div class="account-balance ${balCls}">${formatMoney(acc.balance)}</div>
          </div>
        `;
      })
      .join('');
  }

  // Render Transactions Table
  function renderTransactions() {
    const tbody = $('txTableBody');
    const emptyState = $('emptyState');
    const accountMap = Object.fromEntries(data.accounts.map((a) => [a.id, a]));

    let list = [...getPeriodTransactions()];

    if (uiState.filterType !== 'all') {
      list = list.filter((t) => t.type === uiState.filterType);
    }
    if (uiState.filterCategory !== 'all') {
      list = list.filter((t) => t.category === uiState.filterCategory);
    }
    if (uiState.filterAccount !== 'all') {
      list = list.filter((t) => t.accountId === uiState.filterAccount);
    }
    if (uiState.search.trim()) {
      const q = uiState.search.trim().toLowerCase();
      list = list.filter((t) => {
        const cat = CATEGORY_MAP[t.category];
        const acc = accountMap[t.accountId];
        return (
          (t.note || '').toLowerCase().includes(q) ||
          (cat && cat.name.toLowerCase().includes(q)) ||
          (acc && acc.name.toLowerCase().includes(q)) ||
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

    const filteredStats = summarize(list);
    $('txResultSummary').textContent = `顯示 ${list.length} 筆交易（收入 ${formatMoney(filteredStats.income)} · 支出 ${formatMoney(filteredStats.expense)}）`;

    if (list.length === 0) {
      tbody.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    tbody.innerHTML = list
      .map((t) => {
        const cat = CATEGORY_MAP[t.category] || { name: t.category, icon: '📌' };
        const acc = accountMap[t.accountId] || { name: t.accountId, icon: '💳' };
        const isInc = t.type === 'income';
        const signed = isInc ? Number(t.amount) : -Number(t.amount);
        return `
          <tr>
            <td class="td-date"><span>${escapeHtml(t.date)}</span><span class="account-pill mobile-acc">${acc.icon} ${escapeHtml(acc.name)}</span></td>
            <td class="td-cat"><span class="cat-pill">${cat.icon} ${escapeHtml(cat.name)}</span></td>
            <td class="td-note">${escapeHtml(t.note || '—')}</td>
            <td class="td-acc"><span class="account-pill">${acc.icon} ${escapeHtml(acc.name)}</span></td>
            <td class="td-amount align-right tx-amount ${isInc ? 'text-income' : 'text-expense'}">${formatMoney(signed, true)}</td>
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
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      const active = btn.dataset.trend === uiState.trendMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderAll() {
    populateStaticFilters();
    renderKPIs();
    renderTrendChart();
    renderDonutChart();
    renderBudgets();
    renderAccounts();
    renderTransactions();
  }

  // Modal helpers
  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function renderCategoryPicker(type, selectedId) {
    const cats = CATEGORIES[type] || CATEGORIES.expense;
    const validSelected = cats.some((c) => c.id === selectedId) ? selectedId : cats[0].id;
    uiState.modalTxType = type;
    uiState.modalSelectedCategory = validSelected;
    $('txCategory').value = validSelected;

    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });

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
  }

  function openTxModal(tx = null) {
    populateStaticFilters();
    if (tx) {
      $('txModalTitle').textContent = '編輯交易紀錄';
      $('txId').value = tx.id;
      $('txAmount').value = tx.amount;
      $('txDate').value = tx.date;
      $('txAccount').value = tx.accountId;
      $('txNote').value = tx.note || '';
      renderCategoryPicker(tx.type, tx.category);
    } else {
      $('txModalTitle').textContent = '新增記帳';
      $('txId').value = '';
      $('txAmount').value = '';
      const today = new Date();
      const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      $('txDate').value = todayStr.startsWith(uiState.selectedMonth)
        ? todayStr
        : `${uiState.selectedMonth}-01`;
      $('txAccount').value = data.accounts[0]?.id || 'cash';
      $('txNote').value = '';
      renderCategoryPicker('expense', 'food');
    }
    openModal('txModal');
    setTimeout(() => $('txAmount').focus(), 40);
  }

  function openBudgetModal() {
    $('budgetFields').innerHTML = CATEGORIES.expense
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

  function openAccountsModal() {
    $('accountFields').innerHTML = data.accounts
      .map(
        (acc) => `
          <label class="field">
            <span>${acc.icon} ${escapeHtml(acc.name)}（初始餘額）</span>
            <input type="number" step="1" name="acc_${acc.id}" value="${Number(acc.initialBalance || 0)}" />
          </label>
        `
      )
      .join('');
    openModal('accountsModal');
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
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(JSON.stringify(data, null, 2), `flowledger-backup-${stamp}.json`, 'application/json');
    showToast('已匯出 JSON 完整備份');
  }

  function exportCsv() {
    const accountMap = Object.fromEntries(data.accounts.map((a) => [a.id, a.name]));
    const headers = ['日期', '類型', '分類', '帳戶', '金額', '備註'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [...data.transactions]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((t) => [
        t.date,
        t.type === 'income' ? '收入' : '支出',
        CATEGORY_MAP[t.category]?.name || t.category,
        accountMap[t.accountId] || t.accountId,
        t.type === 'income' ? t.amount : -t.amount,
        t.note || '',
      ]);
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(csv, `flowledger-transactions-${stamp}.csv`, 'text/csv;charset=utf-8');
    showToast('已匯出 CSV 報表');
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
        data = parsed;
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

  // Event bindings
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
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    $('openAddTxBtn').addEventListener('click', () => openTxModal(null));
    $('editBudgetBtn').addEventListener('click', openBudgetModal);
    $('editAccountsBtn').addEventListener('click', openAccountsModal);
    $('dataModalBtn').addEventListener('click', () => openModal('dataModal'));

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.trendMode = btn.dataset.trend;
        syncControls();
        renderTrendChart();
      });
    });

    // Filters
    $('searchInput').addEventListener('input', (e) => {
      uiState.search = e.target.value;
      renderTransactions();
    });
    $('filterType').addEventListener('change', (e) => {
      uiState.filterType = e.target.value;
      renderTransactions();
    });
    $('filterCategory').addEventListener('change', (e) => {
      uiState.filterCategory = e.target.value;
      renderTransactions();
    });
    $('filterAccount').addEventListener('change', (e) => {
      uiState.filterAccount = e.target.value;
      renderTransactions();
    });
    $('sortBy').addEventListener('change', (e) => {
      uiState.sortBy = e.target.value;
      renderTransactions();
    });

    // Table actions (Edit / Delete)
    $('txTableBody').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-id]');
      if (!btn) return;
      const id = btn.dataset.id;
      const tx = data.transactions.find((t) => t.id === id);
      if (!tx) return;

      if (btn.classList.contains('edit')) {
        openTxModal(tx);
      } else if (btn.classList.contains('delete')) {
        if (confirm(`確定要刪除「${tx.note || CATEGORY_MAP[tx.category]?.name || '這筆紀錄'}」(${formatMoney(tx.amount)}) 嗎？`)) {
          data.transactions = data.transactions.filter((t) => t.id !== id);
          saveData();
          renderAll();
          showToast('已刪除交易紀錄');
        }
      }
    });

    // Tx modal type & category picker
    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderCategoryPicker(btn.dataset.type, null);
      });
    });

    $('categoryPicker').addEventListener('click', (e) => {
      const opt = e.target.closest('.cat-option');
      if (!opt) return;
      uiState.modalSelectedCategory = opt.dataset.cat;
      $('txCategory').value = opt.dataset.cat;
      $('categoryPicker').querySelectorAll('.cat-option').forEach((el) => {
        el.classList.toggle('selected', el === opt);
      });
    });

    // Submit tx form
    $('txForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('txId').value;
      const amount = Number($('txAmount').value);
      const date = $('txDate').value;
      const category = $('txCategory').value;
      const accountId = $('txAccount').value;
      const note = $('txNote').value.trim();

      if (!amount || amount <= 0 || !date || !category) return;

      const payload = {
        id: id || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        type: uiState.modalTxType,
        amount,
        category,
        accountId,
        date,
        note,
      };

      if (id) {
        const idx = data.transactions.findIndex((t) => t.id === id);
        if (idx >= 0) data.transactions[idx] = payload;
        showToast('已更新交易紀錄');
      } else {
        data.transactions.push(payload);
        uiState.selectedMonth = date.slice(0, 7);
        uiState.allTime = false;
        showToast('已新增記帳紀錄');
      }

      saveData();
      syncControls();
      renderAll();
      closeModal('txModal');
    });

    // Submit budgets
    $('budgetForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      data.budgets = data.budgets || {};
      CATEGORIES.expense.forEach((cat) => {
        data.budgets[cat.id] = Math.max(0, Number(fd.get(`budget_${cat.id}`) || 0));
      });
      saveData();
      renderBudgets();
      closeModal('budgetModal');
      showToast('已更新月度分類預算');
    });

    // Submit accounts
    $('accountsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      data.accounts.forEach((acc) => {
        acc.initialBalance = Number(fd.get(`acc_${acc.id}`) || 0);
      });
      saveData();
      renderKPIs();
      renderAccounts();
      closeModal('accountsModal');
      showToast('已更新帳戶初始餘額');
    });

    // Data management
    $('exportJsonBtn').addEventListener('click', exportJson);
    $('exportCsvBtn').addEventListener('click', exportCsv);
    $('importJsonInput').addEventListener('change', (e) => {
      handleImportJson(e.target.files[0]);
      e.target.value = '';
    });
    $('resetSampleBtn').addEventListener('click', () => {
      if (confirm('確定要恢復為預設範例資料嗎？目前的本機修改將會被覆蓋。')) {
        data = clone(DEFAULT_DATA);
        saveData();
        uiState.selectedMonth = getInitialMonth(data.transactions);
        uiState.allTime = false;
        syncControls();
        renderAll();
        closeModal('dataModal');
        showToast('已恢復預設範例資料');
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
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
        hideTooltip();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.chart-stage') && !e.target.closest('.donut-stage')) {
        hideTooltip();
      }
    });
  }

  // Init
  initTheme();
  syncControls();
  bindEvents();
  renderAll();
})();
