// Chart initialization
function initChart() {
    const ctx = document.getElementById('chart');
    if (!ctx) return;

    const chartInstance = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['RC1', 'RC2', 'RC3', 'RC4'],
            datasets: [
                {
                    label: 'Performance',
                    data: [92.13, 95.37, 89.42, 82.5],
                    backgroundColor: '#00e0ff',
                    borderRadius: 8,
                    maxBarThickness: 60
                },
                {
                    label: 'Target',
                    type: 'line',
                    data: [90, 90, 85, 80],
                    borderColor: '#00e0ff',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: false,
                    pointRadius: 5,
                    pointBackgroundColor: '#00e0ff'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: { size: 14, family: "'Inter', sans-serif" },
                        color: '#b4bcd9',
                        padding: 20,
                        usePointStyle: true
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        font: { size: 12 },
                        color: '#b4bcd9',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: { color: '#3a4466' }
                },
                x: {
                    ticks: {
                        font: { size: 13 },
                        color: '#b4bcd9'
                    },
                    grid: { display: false }
                }
            }
        }
    });
}

// Number animation
function animateNumbers() {
    const numbers = document.querySelectorAll('.achievement-num, .score');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateValue(entry.target);
            }
        });
    }, { threshold: 0.5 });

    numbers.forEach(num => observer.observe(num));
}

function animateValue(element) {
    const finalValue = parseFloat(element.textContent);
    const duration = 1200;
    const startTime = Date.now();

    function easeOutQuad(t) {
        return t * (2 - t);
    }

    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuad(progress);
        const current = finalValue * eased;

        if (element.classList.contains('metric-value') ||
            element.classList.contains('score')) {
            element.textContent = current.toFixed(2) + '%';
        } else {
            element.textContent = current.toLocaleString('en-US', {
                maximumFractionDigits: 0
            }).replace(/,/g, ',');
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    update();
}

// ========== RC1 情感识别 ==========
function analyzeRC1() {
    const input = document.getElementById('rc1Input').value.trim();
    const output = document.getElementById('rc1Output');

    if (!input) {
        alert('请输入文本内容');
        return;
    }

    // 模拟分析过程
    output.classList.remove('hidden');

    // 根据输入长度和内容生成不同的情感分布
    const textLength = input.length;
    const hasPositive = /好|棒|满意|喜欢|爱|优秀|完美|赞/g.test(input);
    const hasNegative = /差|差劲|讨厌|厌烦|差|坏|失望|差/g.test(input);

    let positive, neutral, negative;

    if (hasPositive && !hasNegative) {
        positive = 60 + Math.random() * 20;
        negative = 5 + Math.random() * 10;
        neutral = 100 - positive - negative;
    } else if (hasNegative && !hasPositive) {
        negative = 50 + Math.random() * 20;
        positive = 10 + Math.random() * 15;
        neutral = 100 - positive - negative;
    } else {
        positive = 35 + Math.random() * 25;
        negative = 15 + Math.random() * 20;
        neutral = 100 - positive - negative;
    }

    positive = Math.min(Math.max(positive, 0), 100);
    negative = Math.min(Math.max(negative, 0), 100);
    neutral = 100 - positive - negative;

    // 动画显示结果
    animateEmotionBar('rc1Positive', positive);
    animateEmotionBar('rc1Neutral', neutral);
    animateEmotionBar('rc1Negative', negative);
}

function animateEmotionBar(elementId, targetValue) {
    const element = document.getElementById(elementId);
    const valueElement = document.getElementById(elementId + 'Value');
    const duration = 800;
    const startTime = Date.now();
    const startValue = 0;

    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = startValue + (targetValue - startValue) * easeOutQuad(progress);

        element.style.width = currentValue + '%';
        valueElement.textContent = Math.round(currentValue) + '%';

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    function easeOutQuad(t) {
        return t * (2 - t);
    }

    update();
}

// ========== RC2 传播预测 ==========
function analyzeRC2() {
    const input = document.getElementById('rc2Input').value.trim();
    const output = document.getElementById('rc2Output');

    if (!input) {
        alert('请输入话题或关键词');
        return;
    }

    output.classList.remove('hidden');

    // 生成8小时的趋势数据
    const data = generateTrendData();

    // 绘制趋势图
    drawTrendChart(data);

    // 计算统计数据
    const peak = Math.max(...data);
    const avg = Math.round(data.reduce((a, b) => a + b, 0) / data.length);

    document.getElementById('rc2Peak').textContent = peak;
    document.getElementById('rc2Avg').textContent = avg;
}

function generateTrendData() {
    // 生成8个数据点代表8小时
    const data = [];
    let value = 20 + Math.random() * 20;

    for (let i = 0; i < 8; i++) {
        value = value + (Math.random() - 0.5) * 20;
        value = Math.max(10, Math.min(100, value));
        data.push(Math.round(value));
    }

    return data;
}

function drawTrendChart(data) {
    const svg = document.getElementById('rc2Chart');

    // 清空SVG
    while (svg.children.length > 2) {
        svg.removeChild(svg.lastChild);
    }

    const width = 400;
    const height = 150;
    const padding = 20;
    const pointSpacing = (width - 2 * padding) / (data.length - 1);

    // 计算点的坐标
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const range = maxValue - minValue || 1;

    let pathData = `M ${padding} ${height - padding - ((data[0] - minValue) / range) * (height - 2 * padding)}`;
    const points = [];

    for (let i = 0; i < data.length; i++) {
        const x = padding + i * pointSpacing;
        const y = height - padding - ((data[i] - minValue) / range) * (height - 2 * padding);
        pathData += ` L ${x} ${y}`;
        points.push({ x, y });
    }

    // 创建渐变填充区域
    const polygonData = `${pathData} L ${width - padding} ${height - padding} L ${padding} ${height - padding}`;
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', polygonData.replace(/M|L/g, '').replace(/\s+/g, ' ').trim().split(' ').map((v, i) => i % 2 === 0 ? v : v).join(','));
    polygon.setAttribute('fill', 'url(#trendGradient)');
    polygon.setAttribute('stroke', 'none');
    svg.appendChild(polygon);

    // 绘制线
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    line.setAttribute('points', points.map(p => `${p.x},${p.y}`).join(' '));
    line.setAttribute('stroke', '#00e0ff');
    line.setAttribute('stroke-width', '2');
    line.setAttribute('fill', 'none');
    svg.appendChild(line);

    // 绘制数据点
    points.forEach((point, i) => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', point.x);
        circle.setAttribute('cy', point.y);
        circle.setAttribute('r', '3');
        circle.setAttribute('fill', '#00e0ff');
        svg.appendChild(circle);

        // 添加数值标签
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', point.x);
        text.setAttribute('y', point.y - 10);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', '#a0a0a0');
        text.setAttribute('font-size', '10');
        text.textContent = data[i];
        svg.appendChild(text);
    });

    // 添加时间标签
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * pointSpacing;
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', height - 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('fill', '#666666');
        text.setAttribute('font-size', '10');
        text.textContent = `${i}h`;
        svg.appendChild(text);
    }
}

// ========== RC3 信息源溯源 ==========
function analyzeRC3() {
    const input = document.getElementById('rc3Input').value.trim();
    const output = document.getElementById('rc3Output');

    if (!input) {
        alert('请输入信息或话题');
        return;
    }

    output.classList.remove('hidden');

    // 模拟溯源结果
    const sources = ['微博', '抖音', '知乎', '小红书', '头条', 'B站'];
    const source = sources[Math.floor(Math.random() * sources.length)];

    const distance = 2 + Math.floor(Math.random() * 5);
    const hotness = 50 + Math.floor(Math.random() * 50);
    const confidence = (75 + Math.random() * 20).toFixed(1);

    document.getElementById('rc3Source').textContent = source + ' @用户' + Math.floor(Math.random() * 10000);
    document.getElementById('rc3Distance').textContent = distance + ' 层传播';
    document.getElementById('rc3Hotness').textContent = hotness + ' ℃';
    document.getElementById('rc3Confidence').textContent = confidence + '%';
}

// ========== RC4 干预策略 ==========
function analyzeRC4() {
    const select = document.getElementById('rc4Input');
    const selectedType = select.value;
    const output = document.getElementById('rc4Output');

    if (!selectedType) {
        alert('请选择舆情类型');
        return;
    }

    output.classList.remove('hidden');

    const strategies = {
        'negative': {
            strategy: '快速响应 + 官方澄清',
            timing: '事件发生后 2-4 小时内',
            target: '核心受众、意见领袖',
            effect: '减少负面传播 60-70%'
        },
        'viral': {
            strategy: '话题引导 + 内容优化',
            timing: '热点上升期间',
            target: '泛粉丝群体、社交达人',
            effect: '提升品牌声量 40-50%'
        },
        'misinformation': {
            strategy: '事实核查 + 权威发声',
            timing: '谣言传播初期 1 小时内',
            target: '高频转发者、媒体从业者',
            effect: '控制谣言扩散 80-90%'
        },
        'crisis': {
            strategy: '危机管理 + 舆情安抚',
            timing: '立即启动应急预案',
            target: '受影响用户、监管部门',
            effect: '降低舆情风险 70-80%'
        }
    };

    const strategyData = strategies[selectedType];

    document.getElementById('rc4Strategy').textContent = strategyData.strategy;
    document.getElementById('rc4Timing').textContent = strategyData.timing;
    document.getElementById('rc4Target').textContent = strategyData.target;
    document.getElementById('rc4Effect').textContent = strategyData.effect;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    animateNumbers();
});
