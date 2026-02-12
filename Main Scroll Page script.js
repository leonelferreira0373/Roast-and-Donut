// Category filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const storyCards = document.querySelectorAll('.story-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;

        // Filter stories
        storyCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// Search functionality
const navSearch = document.getElementById('navSearch');
if (navSearch) {
    navSearch.addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();

        storyCards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const excerpt = card.querySelector('.card-excerpt').textContent.toLowerCase();

            if (title.includes(searchTerm) || excerpt.includes(searchTerm) || searchTerm === '') {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
}

// Sort functionality
const sortSelect = document.getElementById('sortSelect');
if (sortSelect) {
    sortSelect.addEventListener('change', function () {
        console.log('Sorting by:', this.value);
        // In a real app, this would trigger an API call or re-sort the stories
    });
}

// Load more button
const loadMoreBtn = document.getElementById('loadMore');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
        this.textContent = 'Loading...';

        // Simulate loading
        setTimeout(() => {
            this.textContent = 'Load More Stories';
            console.log('Loading more stories...');
            // In a real app, this would fetch more stories from the API
        }, 1000);
    });
}

// Story card click handling
storyCards.forEach(card => {
    card.addEventListener('click', function (e) {
        console.log('Story clicked:', this.querySelector('.card-title').textContent);
        // In a real app, this would navigate to the full story page
    });

    // Add hover animation
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Featured story click
const featuredStory = document.querySelector('.featured-story');
if (featuredStory) {
    featuredStory.addEventListener('click', function () {
        console.log('Featured story clicked');
        // In a real app, this would navigate to the full story page
    });
}

// ============================================
// LIVE VISITOR COUNTER
// ============================================

// Function to animate number counting
function animateCounter(element, target, duration = 1000) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Initialize visitor counter
function initVisitorCounter() {
    const counterElement = document.getElementById('visitorCount');
    if (!counterElement) return;

    // BACKEND INTEGRATION POINT:
    // Replace this simulated visitor count with actual API call
    // Example:
    // fetch('/api/visitor-count')
    //     .then(response => response.json())
    //     .then(data => {
    //         animateCounter(counterElement, data.count);
    //     });

    // Simulated initial count (replace with real data)
    const initialCount = Math.floor(Math.random() * 50) + 20; // Random between 20-70
    animateCounter(counterElement, initialCount, 2000);

    // Simulated real-time updates (replace with WebSocket or polling)
    setInterval(() => {
        const currentCount = parseInt(counterElement.textContent) || 0;
        // Randomly add or subtract 1-3 visitors
        const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
        const newCount = Math.max(1, currentCount + change); // Ensure at least 1 visitor

        // BACKEND INTEGRATION POINT:
        // Replace with actual WebSocket connection or API polling
        // Example WebSocket:
        // const socket = new WebSocket('ws://yourserver.com/visitor-updates');
        // socket.onmessage = (event) => {
        //     const data = JSON.parse(event.data);
        //     animateCounter(counterElement, data.count, 500);
        // };

        animateCounter(counterElement, newCount, 500);
    }, 5000); // Update every 5 seconds (adjust as needed)
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitorCounter);
} else {
    initVisitorCounter();
}

// ============================================
// VISITOR ANALYTICS GRAPH
// ============================================

// Generate sample data for different time ranges
function generateSampleData(range) {
    const now = new Date();
    let dataPoints = [];
    let labels = [];

    switch (range) {
        case '1d': // 24 hours, hourly data
            for (let i = 23; i >= 0; i--) {
                const date = new Date(now - i * 3600000);
                labels.push(date.getHours() + ':00');
                dataPoints.push(Math.floor(Math.random() * 40) + 20);
            }
            break;

        case '1m': // 30 days, daily data
            for (let i = 29; i >= 0; i--) {
                const date = new Date(now - i * 86400000);
                labels.push((date.getMonth() + 1) + '/' + date.getDate());
                dataPoints.push(Math.floor(Math.random() * 60) + 30);
            }
            break;

        case '1y': // 12 months, monthly data
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            for (let i = 11; i >= 0; i--) {
                const date = new Date(now);
                date.setMonth(date.getMonth() - i);
                labels.push(months[date.getMonth()]);
                dataPoints.push(Math.floor(Math.random() * 100) + 50);
            }
            break;

        case 'all': // All time (quarterly for last 2 years)
            for (let i = 7; i >= 0; i--) {
                const quarter = Math.floor(i / 4);
                const year = now.getFullYear() - Math.floor(i / 4);
                const q = (i % 4) + 1;
                labels.push('Q' + q + ' ' + year);
                dataPoints.push(Math.floor(Math.random() * 150) + 100);
            }
            break;
    }

    return { labels, dataPoints };
}

// Draw line chart on canvas
function drawLineChart(canvas, data) {
    const ctx = canvas.getContext('2d');
    const { labels, dataPoints } = data;

    // Set canvas size based on container
    const container = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Chart config
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Find min and max values
    const maxValue = Math.max(...dataPoints);
    const minValue = Math.min(...dataPoints);
    const valueRange = maxValue - minValue || 1;

    // Draw grid lines
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color') || '#e0e0e0';
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.3;

    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartWidth, y);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Draw axes
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary') || '#999';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, padding.top + chartHeight);
    ctx.lineTo(padding.left + chartWidth, padding.top + chartHeight);
    ctx.stroke();

    // Draw line and fill
    if (dataPoints.length > 0) {
        const stepX = chartWidth / (dataPoints.length - 1 || 1);

        // Create gradient for fill
        const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
        gradient.addColorStop(0, 'rgba(255, 107, 53, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 107, 53, 0.05)');

        // Draw filled area
        ctx.beginPath();
        ctx.moveTo(padding.left, padding.top + chartHeight);

        dataPoints.forEach((value, index) => {
            const x = padding.left + index * stepX;
            const y = padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            if (index === 0) {
                ctx.lineTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.lineTo(padding.left + chartWidth, padding.top + chartHeight);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw line
        ctx.beginPath();
        dataPoints.forEach((value, index) => {
            const x = padding.left + index * stepX;
            const y = padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.strokeStyle = '#ff6b35';
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();

        // Draw dots
        dataPoints.forEach((value, index) => {
            const x = padding.left + index * stepX;
            const y = padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ff6b35';
            ctx.fill();
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }

    // Draw labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary') || '#999';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';

    // X-axis labels (show only subset to avoid crowding)
    const labelStep = Math.ceil(labels.length / 8);
    labels.forEach((label, index) => {
        if (index % labelStep === 0 || index === labels.length - 1) {
            const x = padding.left + (chartWidth / (labels.length - 1 || 1)) * index;
            ctx.fillText(label, x, height - padding.bottom + 20);
        }
    });

    // Y-axis labels
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 5; i++) {
        const value = Math.round(maxValue - (valueRange / 5) * i);
        const y = padding.top + (chartHeight / 5) * i;
        ctx.fillText(value.toString(), padding.left - 10, y);
    }
}

// Update stats display
function updateStats(data) {
    const { dataPoints } = data;

    const peak = Math.max(...dataPoints);
    const avg = Math.round(dataPoints.reduce((a, b) => a + b, 0) / dataPoints.length);
    const total = dataPoints.reduce((a, b) => a + b, 0) * 100; // Simulated total

    document.getElementById('peakToday').textContent = peak;
    document.getElementById('avgVisitors').textContent = avg;
    document.getElementById('totalViews').textContent = total.toLocaleString();
}

// Initialize analytics graph
function initAnalyticsGraph() {
    const canvas = document.getElementById('visitorGraph');
    if (!canvas) return;

    let currentRange = '1d';

    // Function to render graph
    function renderGraph(range) {
        // BACKEND INTEGRATION POINT:
        // Replace with actual API call
        // fetch(`/api/analytics?range=${range}`)
        //     .then(response => response.json())
        //     .then(data => {
        //         drawLineChart(canvas, data);
        //         updateStats(data);
        //     });

        const data = generateSampleData(range);
        drawLineChart(canvas, data);
        updateStats(data);
    }

    // Initial render
    renderGraph(currentRange);

    // Time toggle buttons
    const timeButtons = document.querySelectorAll('.time-btn');
    timeButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active state
            timeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update graph
            currentRange = this.dataset.range;
            renderGraph(currentRange);
        });
    });

    // Redraw on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            renderGraph(currentRange);
        }, 250);
    });
}

// Initialize analytics when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnalyticsGraph);
} else {
    initAnalyticsGraph();
}

// ============================================
// ANALYTICS COLLAPSE TOGGLE
// ============================================

function initAnalyticsToggle() {
    const toggleButton = document.getElementById('analyticsToggle');
    const analyticsContent = document.getElementById('analyticsContent');
    const section = document.querySelector('.visitor-counter-section');

    if (!toggleButton || !analyticsContent) return;

    toggleButton.addEventListener('click', function () {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';

        // Toggle aria-expanded
        this.setAttribute('aria-expanded', !isExpanded);

        // Toggle collapsed class
        analyticsContent.classList.toggle('collapsed');

        // Toggle expanded class on section for padding control
        if (section) {
            section.classList.toggle('expanded');
        }

        // If expanding, trigger graph redraw after animation
        if (isExpanded === false) {
            setTimeout(() => {
                // Trigger graph redraw to ensure proper sizing
                const canvas = document.getElementById('visitorGraph');
                if (canvas) {
                    const event = new Event('resize');
                    window.dispatchEvent(event);
                }
            }, 500);
        }
    });
}

// Initialize toggle when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnalyticsToggle);
} else {
    initAnalyticsToggle();
}
