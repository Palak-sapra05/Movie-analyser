document.addEventListener('DOMContentLoaded', () => {
    // Chart Defaults for Premium Look
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    // Data Store (Base Data)
    const genreData = {
        action: {
            revenue: [450, 720, 300, 850, 600],
            revenueLabels: ['Mad Max', 'John Wick 4', 'Extraction 2', 'Mission Impossible', 'Fast X'],
            ratings: [8.5, 7.9, 8.2, 8.8, 6.5],
            ratingLabels: ['Critic', 'Audience', 'IMDb', 'Rotten Tomatoes', 'Metacritic'],
            trends: [65, 70, 85, 90, 80, 75] // Initial trends
        },
        comedy: {
            revenue: [200, 150, 300, 180, 250],
            revenueLabels: ['Barbie', 'No Hard Feelings', 'Super Mario', 'Asteroid City', 'Next Goal Wins'],
            ratings: [7.5, 6.8, 8.0, 7.2, 6.9],
            ratingLabels: ['Critic', 'Audience', 'IMDb', 'Rotten Tomatoes', 'Metacritic'],
            trends: [50, 60, 55, 65, 70, 60]
        },
        drama: {
            revenue: [120, 350, 180, 220, 150],
            revenueLabels: ['Oppenheimer', 'Killers of Flower Moon', 'Past Lives', 'The Whale', 'Tar'],
            ratings: [9.2, 8.8, 9.0, 8.5, 8.1],
            revenue: [40, 55, 70, 75, 80, 85]
        },
        scifi: {
            revenue: [600, 450, 700, 350, 500],
            revenueLabels: ['Dune 2', 'Rebel Moon', 'Guardians 3', 'The Creator', 'Spider-Verse'],
            ratings: [8.8, 6.5, 8.5, 7.8, 9.4],
            ratingLabels: ['Critic', 'Audience', 'IMDb', 'Rotten Tomatoes', 'Metacritic'],
            trends: [70, 75, 80, 95, 85, 90]
        }
    };

    // Chart Instances
    let revenueChart, ratingsChart, trendsChart;
    let updateInterval; // Store interval ID to clear it

    // Real-time Update Logic
    function startRealTimeUpdates(chart) {
        if (updateInterval) clearInterval(updateInterval);

        updateInterval = setInterval(() => {
            // Get current user activity simulation
            const data = chart.data.datasets[0].data;
            const labels = chart.data.labels;

            // Generate new random data point (simulating active users)
            // Fluctuate around the last value
            const lastValue = data[data.length - 1];
            const change = Math.floor(Math.random() * 10) - 5; // -5 to +5
            const newValue = Math.max(10, Math.min(100, lastValue + change));

            // Generate time label
            const now = new Date();
            const timeLabel = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

            // Add new data
            labels.push(timeLabel);
            data.push(newValue);

            // Remove old data to keep chart clean (sliding window of 10 points)
            if (data.length > 10) {
                labels.shift();
                data.shift();
            }

            chart.update('none'); // Update without full re-render for smooth animation
        }, 2000); // Update every 2 seconds
    }

    function initCharts(genre) {
        const data = genreData[genre] || genreData.action; // Fallback

        // Revenue Chart (Bar)
        const ctxRev = document.getElementById('revenueChart').getContext('2d');
        if (revenueChart) revenueChart.destroy();

        revenueChart = new Chart(ctxRev, {
            type: 'bar',
            data: {
                labels: data.revenueLabels,
                datasets: [{
                    label: 'Revenue ($M)',
                    data: data.revenue,
                    backgroundColor: [
                        'rgba(139, 92, 246, 0.7)',
                        'rgba(6, 182, 212, 0.7)',
                        'rgba(244, 63, 94, 0.7)',
                        'rgba(139, 92, 246, 0.7)',
                        'rgba(6, 182, 212, 0.7)'
                    ],
                    borderRadius: 6,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });

        // Ratings Chart (Radar)
        const ctxRate = document.getElementById('ratingsChart').getContext('2d');
        if (ratingsChart) ratingsChart.destroy();

        ratingsChart = new Chart(ctxRate, {
            type: 'radar',
            data: {
                labels: data.ratingLabels,
                datasets: [{
                    label: 'Scores',
                    data: data.ratings,
                    backgroundColor: 'rgba(244, 63, 94, 0.2)',
                    borderColor: '#f43f5e',
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#f43f5e',
                    pointHoverBackgroundColor: '#f43f5e'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        pointLabels: { color: '#94a3b8' },
                        suggestedMin: 0,
                        suggestedMax: 10
                    }
                }
            }
        });

        // Trends Chart (Real-time Line)
        const ctxTrend = document.getElementById('trendsChart').getContext('2d');
        if (trendsChart) {
            trendsChart.destroy();
            if (updateInterval) clearInterval(updateInterval);
        }

        trendsChart = new Chart(ctxTrend, {
            type: 'line',
            data: {
                labels: ['12:00:00', '12:00:02', '12:00:04', '12:00:06', '12:00:08', '12:00:10'], // Initial placeholders
                datasets: [{
                    label: 'Live Concurrent Viewers (k)',
                    data: data.trends || [60, 62, 65, 63, 68, 70], // Fallback data
                    borderColor: '#06b6d4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1000,
                    easing: 'linear'
                },
                plugins: {
                    legend: { display: true, labels: { color: '#94a3b8' } }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });

        // Start the real-time simulation
        startRealTimeUpdates(trendsChart);
    }

    // Genre Switcher
    const buttons = document.querySelectorAll('.controls .btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            buttons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const genre = e.target.dataset.genre;
            initCharts(genre);
        });
    });

    // Initialize with Action
    initCharts('action');
});
