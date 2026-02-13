// ダミーデータ
const dummyData = {
    // 月別データ（6ヶ月分：7月から12月）
    months: ['7月', '8月', '9月', '10月', '11月', '12月'],
    genaiIntroductionMonth: -1, // GenAI導入月は表示期間外（4月）
    
    // KGI: 売上推移（目標含む）
    // 売上 = セッション数 × 購買率 × 購買単価 に基づいて計算
    // 7月: 240000 × 0.028 × 11000 = 73,920,000
    // 8月: 245000 × 0.029 × 11100 = 78,865,500
    // 9月: 248000 × 0.0295 × 11200 = 81,971,200
    // 10月: 252000 × 0.030 × 11250 = 85,050,000
    // 11月: 255000 × 0.030 × 11250 = 86,062,500
    // 12月: 255000 × 0.030 × 11250 = 86,062,500（現在値）
    revenue: {
        actual: [73920000, 78865500, 81971200, 85050000, 86062500, 86062500],
        target: [90000000, 92000000, 94000000, 96000000, 98000000, 100000000] // ギリギリ到達できない目標
    },
    
    // 主要KPI（現在値）
    // 計算式に基づいて調整：
    // セッション数 = オーガニック + オウンド + SNS + その他
    // 購買率 = 商品表示率 × カート追加率 × 決済完了率
    // 購買単価 = 購買点数 × 点単価
    // 売上 = セッション数 × 購買率 × 購買単価
    currentKPI: {
        sessions: 255000,
        bounceRate: 45.2,
        pageViews: 1224000, // PV数（総数）
        avgPageViews: 4.8, // 平均PV数
        searchCount: 137000, // 検索数（総数）
        avgSearchCount: 2.3, // 平均検索数
        clickCount: 48500,
        clickRate: 19.0,
        purchaseAmount: 81200000,
        // KPIツリー用データ（計算式に基づく）
        organicSessions: 102000, // オーガニックセッション数
        ownedSessions: 76500, // オウンドセッション数
        snsSessions: 51000, // SNSセッション数
        otherSessions: 25500, // その他セッション数（合計: 255000）
        productViewRate: 50.0, // 商品表示率（%）
        cartAddRate: 20.0, // カート追加率（%）
        purchaseCompleteRate: 30.0, // 決済完了率（%）
        purchaseRate: 3.0, // 購買率 = 50.0% × 20.0% × 30.0% = 3.0%
        purchaseItemCount: 2.5, // 購買点数
        itemPrice: 4500, // 点単価（円）
        purchasePrice: 11250, // 購買単価 = 2.5 × 4500 = 11250円
        // 売上 = 255000 × 0.03 × 11250 = 86,062,500円（約8606万円）
        repeatRate: 28.5, // リピート率
        repeatCustomers: 72800, // リピート購入者数
        customerLTV: 145000, // 顧客単価（LTV）
        avgCustomerLTV: 18500, // 平均顧客単価
        // 前月比（前月比パーセンテージ）- プラスとマイナスを混在
        sessionsChange: 2.5, // セッション数前月比
        purchaseRateChange: 1.2, // 購買率前月比
        purchasePriceChange: -0.8, // 購買単価前月比（マイナス）
        organicSessionsChange: 3.0, // オーガニックセッション数前月比
        ownedSessionsChange: 1.5, // オウンドセッション数前月比
        snsSessionsChange: 4.2, // SNSセッション数前月比
        otherSessionsChange: -1.0, // その他セッション数前月比（マイナス）
        cartAddRateChange: 0.8, // カート追加率前月比
        purchaseCompleteRateChange: 1.5, // 決済完了率前月比
        productViewRateChange: -0.5, // 商品表示率前月比（マイナス）
        purchaseItemCountChange: -1.2, // 購買点数前月比（マイナス）
        itemPriceChange: 0.4, // 点単価前月比
        revenueChange: 2.8 // 売上前月比
    },
    
    // セッション数推移（検索利用有無別）
    sessionTrend: {
        noSearch: [118000, 115000, 112000, 110000, 108000, 105000], // 検索未利用
        normalSearch: [75000, 73000, 70000, 68000, 65000, 63000], // 普通検索利用
        aiSearch: [62000, 68000, 72000, 75000, 78000, 80000] // AI検索利用
    },
    
    // 閲覧数推移（検索経路別）
    pageViewsTrend: {
        noSearch: [118000, 115000, 112000, 110000, 108000, 105000],
        normalSearch: [75000, 73000, 70000, 68000, 65000, 63000],
        aiSearch: [62000, 68000, 72000, 75000, 78000, 80000]
    },
    
    // 平均閲覧数推移（検索経路別）
    avgPageViewsTrend: {
        noSearch: [3.1, 3.2, 3.3, 3.2, 3.1, 3.2],
        normalSearch: [4.8, 4.9, 5.0, 4.9, 5.0, 5.1],
        aiSearch: [7.0, 7.1, 7.2, 7.3, 7.4, 7.5]
    },
    
    // 検索数推移（検索経路別）
    searchCountTrend: {
        noSearch: [0, 0, 0, 0, 0, 0],
        normalSearch: [75000, 73000, 70000, 68000, 65000, 63000],
        aiSearch: [62000, 68000, 72000, 75000, 78000, 80000]
    },
    
    // 平均検索数推移（検索経路別）
    avgSearchCountTrend: {
        noSearch: [0, 0, 0, 0, 0, 0],
        normalSearch: [1.5, 1.6, 1.6, 1.7, 1.7, 1.8],
        aiSearch: [2.4, 2.5, 2.6, 2.7, 2.8, 2.9]
    },
    
    // クリック数推移（検索経路別）
    clickCountTrend: {
        noSearch: [14616, 14720, 14784, 14080, 13392, 13440],
        normalSearch: [14400, 14016, 14000, 13600, 13000, 12852],
        aiSearch: [14880, 17000, 18720, 20250, 21840, 23200]
    },
    
    // クリック率推移（検索経路別）
    clickRateTrend: {
        noSearch: [12.4, 12.8, 13.2, 12.8, 12.4, 12.8],
        normalSearch: [19.2, 19.2, 20.0, 20.0, 20.0, 20.4],
        aiSearch: [24.0, 25.0, 26.0, 27.0, 28.0, 29.0]
    },
    
    // 購買率推移（検索経路別）
    purchaseRateTrend: {
        noSearch: [2.0, 2.1, 2.1, 2.0, 2.1, 2.1],
        normalSearch: [3.8, 3.9, 4.0, 4.0, 4.0, 4.1],
        aiSearch: [6.0, 6.2, 6.4, 6.5, 6.6, 6.8]
    },
    
    // 購買単価推移（検索経路別）
    purchasePriceTrend: {
        noSearch: [8400, 8600, 8700, 8500, 8600, 8700],
        normalSearch: [9100, 9300, 9400, 9300, 9400, 9500],
        aiSearch: [11300, 11400, 11500, 11600, 11700, 11800]
    },
    
    // AI検索利用率推移（GenAI導入前後：12ヶ月分）
    aiSearchUsage: {
        before: {
            normalSearch: [100, 100, 100], // 1-3月（ほぼ一定）
            aiSearch: [0, 0, 0] // 1-3月
        },
        after: {
            normalSearch: [65, 65, 65, 65, 65, 65, 65, 65, 65], // 4-12月（ほぼ一定）
            aiSearch: [35, 39, 42, 45, 48, 50, 52, 54, 56] // 4-12月
        }
    },
    
    // 0件ヒット時の離脱率（GenAI導入前後：12ヶ月分）
    zeroHitBounceRate: {
        before: [68.5, 69.2, 70.1], // 1-3月
        after: [47.2, 46.8, 47.1, 46.5, 46.0, 45.8, 45.5, 45.2, 45.0] // 4-12月
    },
    
    // GenAI導入前後の月データ（12ヶ月分）
    genaiMonths: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    genaiIntroductionMonthIndex: 3, // 4月（0ベース）
    
    // 検索ワードの平均文字数・単語数（検索経路別）
    searchWordLength: {
        normalSearch: {
            avgChars: [8.2, 8.3, 8.4, 8.3, 8.4, 8.5],
            avgWords: [2.1, 2.1, 2.2, 2.1, 2.2, 2.2]
        },
        aiSearch: {
            avgChars: [15.8, 16.2, 16.5, 16.8, 17.1, 17.4],
            avgWords: [4.2, 4.3, 4.4, 4.5, 4.6, 4.7]
        }
    },
    
    // 0件検索時のAIレコメンドのCTR（GenAI導入前後：12ヶ月分）
    zeroHitAICTR: {
        before: [0, 0, 0], // 1-3月（GenAI導入前）
        after: [12.5, 13.2, 13.8, 14.2, 14.6, 15.0, 15.3, 15.5, 15.8] // 4-12月
    },
    
    // FB数（グッドマーク・バッドマーク）（GenAI導入前後：12ヶ月分）
    feedback: {
        good: {
            before: [0, 0, 0], // 1-3月
            after: [850, 920, 880, 950, 910, 980, 940, 1000, 960] // 4-12月（上下動）
        },
        bad: {
            before: [0, 0, 0], // 1-3月
            after: [420, 450, 480, 440, 470, 500, 460, 490, 520] // 4-12月（バッドマークの割合を多く、上下動）
        }
    },
    
    // 別カテゴリ商品レコメンド購買率（GenAI導入前後：12ヶ月分）
    crossCategoryPurchaseRate: {
        before: [0, 0, 0], // 1-3月（GenAI導入前は0）
        after: [4.8, 5.2, 5.5, 5.8, 6.1, 6.4, 6.6, 6.8, 7.0] // 4-12月
    },
    
    // 検索ワード別の検索数、CTR、CVR（ランキング用）- より曖昧で文字数が多いワード
    searchWordRanking: [
        { word: '肌の調子が悪い時に使える優しい成分のコスメティック商品', searchCount: 12500, ctr: 28.5, cvr: 6.8 },
        { word: 'プレゼントとして贈りたいけど何がいいかわからない時に選べるもの', searchCount: 11200, ctr: 26.2, cvr: 7.2 },
        { word: 'おしゃれだけど実用的で毎日使えるようなバッグや小物', searchCount: 9800, ctr: 24.8, cvr: 5.9 },
        { word: '年齢を重ねても使い続けられるような高品質なファッションアイテム', searchCount: 9200, ctr: 22.1, cvr: 6.1 },
        { word: '初心者でも簡単に使えて効果が実感できるような家電製品', searchCount: 8500, ctr: 25.3, cvr: 5.5 },
        { word: '敏感肌の人でも安心して使えるようなスキンケア商品', searchCount: 7800, ctr: 23.7, cvr: 6.3 },
        { word: '特別な日に着たいような上品でエレガントな服装', searchCount: 7200, ctr: 27.1, cvr: 7.5 },
        { word: '忙しい毎日でも手軽にケアできるような美容グッズ', searchCount: 6800, ctr: 21.4, cvr: 5.2 },
        { word: '長く愛用できるようなデザインと機能性を兼ね備えたアイテム', searchCount: 6500, ctr: 24.6, cvr: 6.0 },
        { word: '環境に配慮しながらもおしゃれに使えるようなエコな商品', searchCount: 6200, ctr: 26.8, cvr: 6.7 }
    ]
};

// Chart.jsのデフォルト設定
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#666';

// カラーパレット
const colors = {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#4caf50',
    warning: '#ff9800',
    danger: '#f44336',
    info: '#2196f3',
    genai: '#00bcd4',
    normal: '#9e9e9e',
    noSearch: '#607d8b',
    target: '#ff9800'
};

// GenAI導入月を示すプラグイン
const introductionMonthPlugin = {
    id: 'introductionMonth',
    afterDraw: (chart) => {
        const ctx = chart.ctx;
        const chartArea = chart.chartArea;
        const meta = chart.getDatasetMeta(0);
        const introductionIndex = dummyData.genaiIntroductionMonthIndex;
        
        // チャートのラベルが12ヶ月分（genaiMonths）の場合のみ表示
        if (chart.data.labels && chart.data.labels.length === 12 && introductionIndex >= 0 && meta.data[introductionIndex]) {
            const x = meta.data[introductionIndex].x;
            
            ctx.save();
            ctx.strokeStyle = colors.warning;
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(x, chartArea.top);
            ctx.lineTo(x, chartArea.bottom);
            ctx.stroke();
            ctx.restore();
        }
    }
};

// フィルタ処理
let currentFilters = {
    period: 'all',
    category: 'all',
    device: 'all'
};

function getFilteredData(data, filterType = 'period') {
    // 簡易実装：実際のフィルタリングロジックは必要に応じて拡張
    return data;
}

function updateFilters(section) {
    if (section === 1) {
        currentFilters.period = document.getElementById('periodFilter1').value;
        currentFilters.category = document.getElementById('categoryFilter1').value;
    } else if (section === 2) {
        // KPIツリーのフィルタは個別に処理
        const periodFilterKPI = document.getElementById('periodFilterKPI');
        if (periodFilterKPI) {
            currentFilters.period = periodFilterKPI.value;
        }
        const searchUsageRadio = document.querySelector('input[name="searchUsageFilterKPI"]:checked');
        if (searchUsageRadio) {
            currentFilters.searchUsage = searchUsageRadio.value;
        }
    } else if (section === 3) {
        currentFilters.period = document.getElementById('periodFilter3').value;
        currentFilters.category = document.getElementById('categoryFilter3').value;
    } else if (section === 4) {
        currentFilters.period = document.getElementById('periodFilter4').value;
    }
    
    // フィルタ変更時にチャートを更新
    updateAllCharts();
}

// フィルタイベントリスナー（各セクションごと）
document.getElementById('periodFilter1').addEventListener('change', () => updateFilters(1));
document.getElementById('categoryFilter1').addEventListener('change', () => updateFilters(1));

// KPIツリーのフィルタ
const periodFilterKPI = document.getElementById('periodFilterKPI');
if (periodFilterKPI) {
    periodFilterKPI.addEventListener('change', () => updateFilters(2));
}
document.querySelectorAll('input[name="searchUsageFilterKPI"]').forEach(radio => {
    radio.addEventListener('change', () => updateFilters(2));
});

// セクション3のフィルタは削除されたため、イベントリスナーも削除

// セクション4のフィルタ
document.getElementById('periodFilter4').addEventListener('change', () => updateFilters(4));

// 数値フォーマット関数
function formatNumber(num) {
    return num.toLocaleString('ja-JP');
}

function formatCurrency(num) {
    return '¥' + num.toLocaleString('ja-JP');
}

// 1. KGI推移: 売上推移チャート
let revenueChart;
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    revenueChart = new Chart(ctx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '実績',
                    data: dummyData.revenue.actual,
                    borderColor: colors.primary,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointBackgroundColor: colors.primary,
                    tension: 0.4
                },
                {
                    label: '目標',
                    data: dummyData.revenue.target,
                    borderColor: colors.target,
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 4,
                    pointBackgroundColor: colors.target,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    },
                    title: {
                        display: true,
                        text: '売上金額 (円)'
                    }
                }
            }
        }
    });
}

// 2. 主要KPI状況（KPIツリー表示）
function formatChange(change) {
    const sign = change >= 0 ? '+' : '';
    return `前月比 ${sign}${change.toFixed(1)}%`;
}

function updateKPITreeValues() {
    // 0階層目: 売上（KGI推移から取得）
    const revenue = dummyData.revenue.actual[dummyData.revenue.actual.length - 1];
    document.getElementById('revenueValue').textContent = formatCurrency(revenue);
    document.getElementById('revenueChange').innerHTML = formatChange(dummyData.currentKPI.revenueChange);
    
    // 1階層目
    document.getElementById('sessionCountValue').textContent = formatNumber(dummyData.currentKPI.sessions);
    document.getElementById('sessionCountChange').innerHTML = formatChange(dummyData.currentKPI.sessionsChange);
    
    document.getElementById('purchaseRateValue').textContent = dummyData.currentKPI.purchaseRate.toFixed(1) + '%';
    document.getElementById('purchaseRateChange').innerHTML = formatChange(dummyData.currentKPI.purchaseRateChange);
    
    document.getElementById('purchasePriceValue').textContent = formatCurrency(dummyData.currentKPI.purchasePrice);
    document.getElementById('purchasePriceChange').innerHTML = formatChange(dummyData.currentKPI.purchasePriceChange);
    
    // 2階層目: セッション数の子要素
    document.getElementById('organicSessionValue').textContent = formatNumber(dummyData.currentKPI.organicSessions);
    document.getElementById('organicSessionChange').innerHTML = formatChange(dummyData.currentKPI.organicSessionsChange);
    
    document.getElementById('ownedSessionValue').textContent = formatNumber(dummyData.currentKPI.ownedSessions);
    document.getElementById('ownedSessionChange').innerHTML = formatChange(dummyData.currentKPI.ownedSessionsChange);
    
    document.getElementById('snsSessionValue').textContent = formatNumber(dummyData.currentKPI.snsSessions);
    document.getElementById('snsSessionChange').innerHTML = formatChange(dummyData.currentKPI.snsSessionsChange);
    
    document.getElementById('otherSessionValue').textContent = formatNumber(dummyData.currentKPI.otherSessions);
    document.getElementById('otherSessionChange').innerHTML = formatChange(dummyData.currentKPI.otherSessionsChange);
    
    // 2階層目: 購買率の子要素
    document.getElementById('productViewRateValue').textContent = dummyData.currentKPI.productViewRate.toFixed(1) + '%';
    document.getElementById('productViewRateChange').innerHTML = formatChange(dummyData.currentKPI.productViewRateChange);
    
    document.getElementById('cartAddRateValue').textContent = dummyData.currentKPI.cartAddRate.toFixed(1) + '%';
    document.getElementById('cartAddRateChange').innerHTML = formatChange(dummyData.currentKPI.cartAddRateChange);
    
    document.getElementById('purchaseCompleteRateValue').textContent = dummyData.currentKPI.purchaseCompleteRate.toFixed(1) + '%';
    document.getElementById('purchaseCompleteRateChange').innerHTML = formatChange(dummyData.currentKPI.purchaseCompleteRateChange);
    
    // 2階層目: 購買単価の子要素
    document.getElementById('purchaseItemCountValue').textContent = dummyData.currentKPI.purchaseItemCount.toFixed(1) + '個';
    document.getElementById('purchaseItemCountChange').innerHTML = formatChange(dummyData.currentKPI.purchaseItemCountChange);
    
    document.getElementById('itemPriceValue').textContent = formatCurrency(dummyData.currentKPI.itemPrice);
    document.getElementById('itemPriceChange').innerHTML = formatChange(dummyData.currentKPI.itemPriceChange);
}

// 3. 主要KPI状況の時系列推移チャート
let sessionTrendChart, purchaseRateTrendMainChart, purchasePriceTrendMainChart;
let pvTrendChart, longSearchBounceRateChart;

function initMainKPITrendCharts() {
    // セッション数推移（3本の折れ線グラフ）
    const sessionCtx = document.getElementById('sessionTrendChart').getContext('2d');
    sessionTrendChart = new Chart(sessionCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '検索未利用',
                    data: dummyData.sessionTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索利用',
                    data: dummyData.sessionTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索利用',
                    data: dummyData.sessionTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: 'セッション数' }
                }
            }
        }
    });
    
    // セッション数推移のフィルタイベント
    setupChartFilters('session', sessionTrendChart, (selected) => {
        const datasets = [];
        if (selected.includes('noSearch')) {
            datasets.push({
                label: '検索未利用',
                data: dummyData.sessionTrend.noSearch,
                borderColor: colors.noSearch,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('normalSearch')) {
            datasets.push({
                label: '普通検索利用',
                data: dummyData.sessionTrend.normalSearch,
                borderColor: colors.normal,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('aiSearch')) {
            datasets.push({
                label: 'AI検索利用',
                data: dummyData.sessionTrend.aiSearch,
                borderColor: colors.genai,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        sessionTrendChart.data.datasets = datasets;
        sessionTrendChart.update();
    });

    // 購買率推移（3本の折れ線グラフ）
    const purchaseRateMainCtx = document.getElementById('purchaseRateTrendMainChart').getContext('2d');
    purchaseRateTrendMainChart = new Chart(purchaseRateMainCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '検索未利用',
                    data: dummyData.purchaseRateTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索利用',
                    data: dummyData.purchaseRateTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索利用',
                    data: dummyData.purchaseRateTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: '購買率 (%)' }
                }
            }
        }
    });
    
    // 購買率推移のフィルタイベント
    setupChartFilters('purchaseRate', purchaseRateTrendMainChart, (selected) => {
        const datasets = [];
        if (selected.includes('noSearch')) {
            datasets.push({
                label: '検索未利用',
                data: dummyData.purchaseRateTrend.noSearch,
                borderColor: colors.noSearch,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('normalSearch')) {
            datasets.push({
                label: '普通検索利用',
                data: dummyData.purchaseRateTrend.normalSearch,
                borderColor: colors.normal,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('aiSearch')) {
            datasets.push({
                label: 'AI検索利用',
                data: dummyData.purchaseRateTrend.aiSearch,
                borderColor: colors.genai,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        purchaseRateTrendMainChart.data.datasets = datasets;
        purchaseRateTrendMainChart.update();
    });

    // 購買単価推移（3本の折れ線グラフ）
    const purchasePriceMainCtx = document.getElementById('purchasePriceTrendMainChart').getContext('2d');
    purchasePriceTrendMainChart = new Chart(purchasePriceMainCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '検索未利用',
                    data: dummyData.purchasePriceTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索利用',
                    data: dummyData.purchasePriceTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索利用',
                    data: dummyData.purchasePriceTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: false,
                    ticks: { callback: (v) => formatCurrency(v) },
                    title: { display: true, text: '購買単価 (円)' }
                }
            }
        }
    });
    
    // 購買単価推移のフィルタイベント
    setupChartFilters('purchasePrice', purchasePriceTrendMainChart, (selected) => {
        const datasets = [];
        if (selected.includes('noSearch')) {
            datasets.push({
                label: '検索未利用',
                data: dummyData.purchasePriceTrend.noSearch,
                borderColor: colors.noSearch,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('normalSearch')) {
            datasets.push({
                label: '普通検索利用',
                data: dummyData.purchasePriceTrend.normalSearch,
                borderColor: colors.normal,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('aiSearch')) {
            datasets.push({
                label: 'AI検索利用',
                data: dummyData.purchasePriceTrend.aiSearch,
                borderColor: colors.genai,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        purchasePriceTrendMainChart.data.datasets = datasets;
        purchasePriceTrendMainChart.update();
    });
}

// チャートフィルタのセットアップ関数
function setupChartFilters(chartName, chart, updateCallback) {
    // チャート名に応じたID名を生成
    const chartNameMap = {
        'session': 'Session',
        'purchaseRate': 'PurchaseRate',
        'purchasePrice': 'PurchasePrice',
        'PV': 'PV'
    };
    const idSuffix = chartNameMap[chartName] || chartName.charAt(0).toUpperCase() + chartName.slice(1);
    
    const periodSelect = document.getElementById(`periodFilter${idSuffix}`);
    const categorySelect = document.getElementById(`categoryFilter${idSuffix}`);
    const checkboxes = document.querySelectorAll(`input[name="searchUsage${idSuffix}"]`);
    
    function updateChart() {
        const selected = Array.from(checkboxes)
            .filter(cb => cb.checked && cb.value !== 'all')
            .map(cb => cb.value);
        // "all"が選択されている場合は全てのデータを表示
        const hasAll = Array.from(checkboxes).some(cb => cb.checked && cb.value === 'all');
        if (hasAll || selected.length === 0) {
            updateCallback(['noSearch', 'normalSearch', 'aiSearch']);
        } else if (selected.length > 0) {
            updateCallback(selected);
        }
    }
    
    if (periodSelect) {
        periodSelect.addEventListener('change', updateChart);
    }
    // セッション数推移にはカテゴリフィルタがない
    if (categorySelect && chartName !== 'session') {
        categorySelect.addEventListener('change', updateChart);
    }
    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateChart);
    });
}

// 旧トレンドチャート関数（削除予定だが、後方互換性のため残す）
let pageViewsTrendChart, avgPageViewsTrendChart, searchCountTrendChart, avgSearchCountTrendChart;
let clickCountTrendChart, clickRateTrendChart, purchaseRateTrendChart, purchasePriceTrendChart;

function initTrendCharts() {
    // 閲覧数推移
    const pageViewsCtx = document.getElementById('pageViewsTrendChart').getContext('2d');
    pageViewsTrendChart = new Chart(pageViewsCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.pageViewsTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.pageViewsTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.pageViewsTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: 'PV数' }
                }
            }
        }
    });

    // 平均閲覧数推移
    const avgPageViewsCtx = document.getElementById('avgPageViewsTrendChart').getContext('2d');
    avgPageViewsTrendChart = new Chart(avgPageViewsCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.avgPageViewsTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.avgPageViewsTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.avgPageViewsTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '回';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '回' },
                    title: { display: true, text: '平均PV数' }
                }
            }
        }
    });

    // 検索数推移
    const searchCountCtx = document.getElementById('searchCountTrendChart').getContext('2d');
    searchCountTrendChart = new Chart(searchCountCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.searchCountTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.searchCountTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.searchCountTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: '検索数' }
                }
            }
        }
    });

    // 平均検索数推移
    const avgSearchCountCtx = document.getElementById('avgSearchCountTrendChart').getContext('2d');
    avgSearchCountTrendChart = new Chart(avgSearchCountCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.avgSearchCountTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.avgSearchCountTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.avgSearchCountTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '回';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '回' },
                    title: { display: true, text: '平均検索数' }
                }
            }
        }
    });

    // クリック数推移
    const clickCountCtx = document.getElementById('clickCountTrendChart').getContext('2d');
    clickCountTrendChart = new Chart(clickCountCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.clickCountTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.clickCountTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.clickCountTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: 'クリック数' }
                }
            }
        }
    });

    // クリック率推移
    const clickRateCtx = document.getElementById('clickRateTrendChart').getContext('2d');
    clickRateTrendChart = new Chart(clickRateCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.clickRateTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.clickRateTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.clickRateTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: 'クリック率 (%)' }
                }
            }
        }
    });

    // 購買率推移
    const purchaseRateCtx = document.getElementById('purchaseRateTrendChart').getContext('2d');
    purchaseRateTrendChart = new Chart(purchaseRateCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.purchaseRateTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.purchaseRateTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.purchaseRateTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: '購買率 (%)' }
                }
            }
        }
    });

    // 購買単価推移
    const purchasePriceCtx = document.getElementById('purchasePriceTrendChart').getContext('2d');
    purchasePriceTrendChart = new Chart(purchasePriceCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '未検索',
                    data: dummyData.purchasePriceTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索',
                    data: dummyData.purchasePriceTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索',
                    data: dummyData.purchasePriceTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: false,
                    ticks: { callback: (v) => formatCurrency(v) },
                    title: { display: true, text: '購買単価 (円)' }
                }
            }
        }
    });
}

// サブKPI状況のチャート初期化
function initSubKPICharts() {
    // 長文検索時の離脱率チャート
    const longSearchCtx = document.getElementById('longSearchBounceRateChart').getContext('2d');
    
    // 長文検索時の離脱率のフィルタ
    const periodFilterLongSearch = document.getElementById('periodFilterLongSearch');
    if (periodFilterLongSearch) {
        periodFilterLongSearch.addEventListener('change', () => {
            // チャートを更新（必要に応じて実装）
            console.log('長文検索時の離脱率フィルタ更新');
        });
    }
    const genaiLabels = dummyData.genaiMonths;
    const beforeBounce = dummyData.zeroHitBounceRate.before;
    const afterBounce = dummyData.zeroHitBounceRate.after;
    const allBefore = [...beforeBounce, ...Array(9).fill(null)];
    const allAfter = [...Array(3).fill(null), ...afterBounce];
    
    longSearchBounceRateChart = new Chart(longSearchCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: genaiLabels,
            datasets: [
                {
                    label: 'GenAI導入前',
                    data: allBefore,
                    borderColor: colors.danger,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                },
                {
                    label: 'GenAI導入後',
                    data: allAfter,
                    borderColor: colors.success,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: '離脱率 (%)' }
                }
            }
        }
    });
    
    // PV数の推移チャート（3本の折れ線グラフ）
    const pvCtx = document.getElementById('pvTrendChart').getContext('2d');
    
    pvTrendChart = new Chart(pvCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '検索未利用',
                    data: dummyData.pageViewsTrend.noSearch,
                    borderColor: colors.noSearch,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: '普通検索利用',
                    data: dummyData.pageViewsTrend.normalSearch,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索利用',
                    data: dummyData.pageViewsTrend.aiSearch,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: 'PV数' }
                }
            }
        }
    });
    
    // PV数推移のフィルタイベント
    setupChartFilters('PV', pvTrendChart, (selected) => {
        const datasets = [];
        if (selected.includes('noSearch')) {
            datasets.push({
                label: '検索未利用',
                data: dummyData.pageViewsTrend.noSearch,
                borderColor: colors.noSearch,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('normalSearch')) {
            datasets.push({
                label: '普通検索利用',
                data: dummyData.pageViewsTrend.normalSearch,
                borderColor: colors.normal,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        if (selected.includes('aiSearch')) {
            datasets.push({
                label: 'AI検索利用',
                data: dummyData.pageViewsTrend.aiSearch,
                borderColor: colors.genai,
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.4
            });
        }
        pvTrendChart.data.datasets = datasets;
        pvTrendChart.update();
    });
}

// 検索ワード別のフィルタ
const periodFilterSearchWord = document.getElementById('periodFilterSearchWord');
if (periodFilterSearchWord) {
    periodFilterSearchWord.addEventListener('change', () => {
        initSearchWordRankingTable();
    });
}
document.querySelectorAll('input[name="searchUsageFilterSearchWord"]').forEach(radio => {
    radio.addEventListener('change', () => {
        initSearchWordRankingTable();
    });
});

// 検索ワードランキングテーブルの初期化と並べ替え機能
let currentSortColumn = null;
let currentSortDirection = 'desc'; // 'asc' or 'desc'

function initSearchWordRankingTable() {
    const tbody = document.getElementById('searchWordRankingBody');
    tbody.innerHTML = '';
    
    // データをコピーして並べ替え
    let sortedData = [...dummyData.searchWordRanking];
    if (currentSortColumn) {
        sortedData.sort((a, b) => {
            const aVal = a[currentSortColumn];
            const bVal = b[currentSortColumn];
            if (currentSortDirection === 'asc') {
                return aVal - bVal;
            } else {
                return bVal - aVal;
            }
        });
    }
    
    sortedData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.word}</td>
            <td>${formatNumber(item.searchCount)}</td>
            <td>${item.ctr.toFixed(1)}</td>
            <td>${item.cvr.toFixed(1)}</td>
        `;
        tbody.appendChild(row);
    });
    
    // 並べ替え機能のイベントリスナー
    document.querySelectorAll('.sortable').forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            const sortColumn = header.getAttribute('data-sort');
            if (currentSortColumn === sortColumn) {
                currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                currentSortColumn = sortColumn;
                currentSortDirection = 'desc';
            }
            
            // 全てのソートインジケーターをリセット
            document.querySelectorAll('.sort-indicator').forEach(indicator => {
                indicator.textContent = '↕';
            });
            
            // 現在のソートカラムのインジケーターを更新
            const indicator = header.querySelector('.sort-indicator');
            indicator.textContent = currentSortDirection === 'asc' ? '↑' : '↓';
            
            initSearchWordRankingTable();
        });
    });
}

// 4. GenAI利用状況チャート
let aiSearchUsageChart, searchWordLengthChart, zeroHitAICTRChart, feedbackChart, crossCategoryPurchaseRateChart;

function initGenAICharts() {
    // GenAI導入前後の月データを準備（12ヶ月分）
    const genaiLabels = dummyData.genaiMonths;
    const introductionIndex = dummyData.genaiIntroductionMonthIndex;
    
    // AI検索の利用率変化（導入前後で表示）
    const aiUsageCtx = document.getElementById('aiSearchUsageChart').getContext('2d');
    
    // 導入前のデータ（1-3月）
    const beforeNormal = dummyData.aiSearchUsage.before.normalSearch;
    const beforeAI = dummyData.aiSearchUsage.before.aiSearch;
    // 導入後のデータ（4-12月）
    const afterNormal = dummyData.aiSearchUsage.after.normalSearch;
    const afterAI = dummyData.aiSearchUsage.after.aiSearch;
    
    // 全期間のデータ（1-3月は導入前、4-12月は導入後）
    const allNormal = [...beforeNormal, ...afterNormal];
    const allAI = [...beforeAI, ...afterAI];
    
    aiSearchUsageChart = new Chart(aiUsageCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: genaiLabels, // 1-12月
            datasets: [
                {
                    label: '普通検索利用率',
                    data: allNormal,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索利用率',
                    data: allAI,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v.toFixed(0) + '%' },
                    title: { display: true, text: '利用率 (%)' }
                }
            }
        }
    });

    // 検索ワードの平均文字数（平均文字数のみ）
    const searchWordCtx = document.getElementById('searchWordLengthChart').getContext('2d');
    searchWordLengthChart = new Chart(searchWordCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: dummyData.months,
            datasets: [
                {
                    label: '普通検索（平均文字数）',
                    data: dummyData.searchWordLength.normalSearch.avgChars,
                    borderColor: colors.normal,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'AI検索（平均文字数）',
                    data: dummyData.searchWordLength.aiSearch.avgChars,
                    borderColor: colors.genai,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '文字';
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '文字' },
                    title: { display: true, text: '平均文字数' }
                }
            }
        }
    });

    // 0件検索時のAIレコメンドのCTR
    const zeroHitAICTRCtx = document.getElementById('zeroHitAICTRChart').getContext('2d');
    const beforeCTR = dummyData.zeroHitAICTR.before;
    const afterCTR = dummyData.zeroHitAICTR.after;
    const allBeforeCTR = [...beforeCTR, ...Array(9).fill(null)];
    const allAfterCTR = [...Array(3).fill(null), ...afterCTR];
    
    zeroHitAICTRChart = new Chart(zeroHitAICTRCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: genaiLabels,
            datasets: [
                {
                    label: 'GenAI導入前',
                    data: allBeforeCTR,
                    borderColor: colors.danger,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                },
                {
                    label: 'GenAI導入後',
                    data: allAfterCTR,
                    borderColor: colors.success,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: 'CTR (%)' }
                }
            }
        }
    });

    // FB数（グッドマーク・バッドマーク）- 積み上げ棒グラフ
    const feedbackCtx = document.getElementById('feedbackChart').getContext('2d');
    const beforeGood = dummyData.feedback.good.before;
    const afterGood = dummyData.feedback.good.after;
    const beforeBad = dummyData.feedback.bad.before;
    const afterBad = dummyData.feedback.bad.after;
    const allBeforeGood = [...beforeGood, ...Array(9).fill(null)];
    const allAfterGood = [...Array(3).fill(null), ...afterGood];
    const allBeforeBad = [...beforeBad, ...Array(9).fill(null)];
    const allAfterBad = [...Array(3).fill(null), ...afterBad];
    
    // 導入前後のデータを結合（導入前は1-3月、導入後は4-12月）
    const allGood = allBeforeGood.map((val, idx) => val !== null ? val : allAfterGood[idx]);
    const allBad = allBeforeBad.map((val, idx) => val !== null ? val : allAfterBad[idx]);
    
    feedbackChart = new Chart(feedbackCtx, {
        type: 'bar',
        plugins: [introductionMonthPlugin],
        data: {
            labels: genaiLabels,
            datasets: [
                {
                    label: 'グッドマーク',
                    data: allGood,
                    backgroundColor: colors.success,
                    borderColor: colors.success,
                    borderWidth: 1
                },
                {
                    label: 'バッドマーク',
                    data: allBad,
                    backgroundColor: colors.danger,
                    borderColor: colors.danger,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: { 
                    grid: { display: false },
                    stacked: true
                },
                y: {
                    beginAtZero: true,
                    stacked: true,
                    ticks: { callback: (v) => formatNumber(v) },
                    title: { display: true, text: 'FB数' }
                }
            }
        }
    });

    // 別カテゴリ商品レコメンド購買率
    const crossCategoryCtx = document.getElementById('crossCategoryPurchaseRateChart').getContext('2d');
    const beforeCross = dummyData.crossCategoryPurchaseRate.before;
    const afterCross = dummyData.crossCategoryPurchaseRate.after;
    const allBeforeCross = [...beforeCross, ...Array(9).fill(null)];
    const allAfterCross = [...Array(3).fill(null), ...afterCross];
    
    crossCategoryPurchaseRateChart = new Chart(crossCategoryCtx, {
        type: 'line',
        plugins: [introductionMonthPlugin],
        data: {
            labels: genaiLabels,
            datasets: [
                {
                    label: 'GenAI導入前',
                    data: allBeforeCross,
                    borderColor: colors.danger,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                },
                {
                    label: 'GenAI導入後',
                    data: allAfterCross,
                    borderColor: colors.success,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 5,
                    tension: 0.4,
                    spanGaps: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            if (context.parsed.y === null) return null;
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
                        },
                        filter: function(tooltipItem) {
                            return tooltipItem.parsed.y !== null;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    ticks: { callback: (v) => v.toFixed(1) + '%' },
                    title: { display: true, text: '購買率 (%)' }
                }
            }
        }
    });
}

// チャート更新関数（フィルタ変更時）
function updateAllCharts() {
    // 実際の実装では、フィルタに応じてデータを再計算してチャートを更新
    // ここでは簡易実装として、チャートを再描画
    console.log('Filters updated:', currentFilters);
}

// 初期化
function init() {
    initRevenueChart();
    updateKPITreeValues();
    initMainKPITrendCharts();
    initSubKPICharts();
    initSearchWordRankingTable();
    initGenAICharts();
}

// ページ読み込み時に初期化
document.addEventListener('DOMContentLoaded', init);
