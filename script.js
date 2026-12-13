document.addEventListener('DOMContentLoaded', function() {
    initChart();
    animateOnScroll();
});

function initChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['RC1\n情感识别', 'RC2\n传播预测', 'RC3\n源追踪', 'RC4\n干预指导'],
            datasets: [
                {
                    label: '实际成绩',
                    data: [92.13, 95.37, 89.42, 82.5],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'],
                    borderColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'],
                    borderWidth: 1,
                    borderRadius: 8,
                    borderSkipped: false
                },
                {
                    label: '目标值',
                    data: [90, 90, 85, 80],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: '#10b981',
                    borderWidth: 2,
                    borderRadius: 8,
                    type: 'line',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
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
                        font: {size: 12, weight: '600'},
                        padding: 20,
                        usePointStyle: true,
                        color: '#6b7280'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(31, 41, 55, 0.95)',
                    padding: 12,
                    titleFont: {size: 13, weight: '600'},
                    bodyFont: {size: 12},
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        font: {size: 11},
                        color: '#6b7280',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        font: {size: 11, weight: '500'},
                        color: '#6b7280'
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });
}

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {threshold: 0.1});

    document.querySelectorAll('.result-card, .achievement, .tech-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Smooth navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Animate numbers
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat .value, .achievement .number');

    numbers.forEach(el => {
        const finalValue = parseFloat(el.textContent);
        const hasPercent = el.textContent.includes('%');
        const isCounter = el.textContent.includes(',') || finalValue > 100;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCount(el, 0, finalValue, 2000, hasPercent, isCounter);
                observer.unobserve(el);
            }
        }, {threshold: 0.5});

        observer.observe(el);
    });
}

function animateCount(element, start, end, duration, hasPercent, isCounter) {
    const range = end - start;
    const startTime = Date.now();

    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + range * easeOutQuad(progress);

        if (isCounter) {
            element.textContent = Math.round(current).toLocaleString();
        } else if (hasPercent) {
            element.textContent = current.toFixed(2) + '%';
        } else {
            element.textContent = current.toFixed(0);
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    update();
}

function easeOutQuad(t) {
    return t * (2 - t);
}

// Initialize number animation when page loads
animateNumbers();

// Add focus visible for accessibility
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid #3b82f6';
        element.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', () => {
        element.style.outline = 'none';
    });
});
