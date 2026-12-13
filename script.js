// Chart initialization
function initChart() {
    const ctx = document.getElementById('chart').getContext('2d');
    new Chart(ctx, {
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    animateNumbers();
});
