// 成长档案页面 JavaScript 功能

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded - 开始初始化...');
    
    try {
        // 导航功能
        initNavigation();
        
        // 成长轨迹控制
        initGrowthTrajectory();
        
        // 对比分析标签切换
        initComparisonTabs();
        
        // 任务进度控制
        initTaskProgress();
        
        // 成就系统
        initAchievements();
        
        // 延迟加载非关键功能
        setTimeout(() => {
            // 数据动画
            initDataAnimations();
            
            // 响应式处理
            initResponsive();
            
            // 工具提示
            initTooltips();
            
            // 搜索功能
            initSearch();
        }, 1000);
        
        // 导出功能
        initExport();
        
        // 分享功能
        initShare();
        
        // 雷达图初始化 - 立即开始
        setTimeout(initRadarChart, 50);
        
        // 如果1秒后Chart.js还没加载，直接使用备用方案
        setTimeout(() => {
            if (typeof Chart === 'undefined') {
                console.log('Chart.js加载较慢，使用备用雷达图');
                createFallbackRadarChart();
            }
        }, 1000);
        
        console.log('所有初始化完成');
    } catch (error) {
        console.error('初始化错误:', error);
    }
});

// 导航功能
function initNavigation() {
    try {
        console.log('导航初始化开始');
        
        // 移动端菜单切换
        const menuToggle = document.querySelector('.nav-mobile-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');
        const menuClose = document.querySelector('.mobile-menu-close');
        
        console.log('导航元素检查:', {
            menuToggle: !!menuToggle,
            mobileMenu: !!mobileMenu,
            menuClose: !!menuClose
        });
        
        // 只有当所有元素都存在时才继续
        if (!menuToggle || !mobileMenu || !menuClose) {
            console.warn('移动端菜单元素未找到，跳过导航初始化');
            return;
        }
        
        // 确保元素有效且addEventListener方法存在
        if (typeof menuToggle.addEventListener !== 'function') {
            console.error('menuToggle.addEventListener不是函数');
            return;
        }
        
        if (typeof menuClose.addEventListener !== 'function') {
            console.error('menuClose.addEventListener不是函数');
            return;
        }
        
        // 添加事件监听器
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            console.log('移动端菜单打开');
        });
        
        menuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            console.log('移动端菜单关闭');
        });
        
        console.log('导航初始化完成');
        
    } catch (error) {
        console.error('导航初始化错误:', error);
    }
}

// 成长轨迹控制
function initGrowthTrajectory() {
    try {
        const viewToggle = document.querySelector('.view-toggle');
        const chartView = document.querySelector('.chart-view');
        const timelineView = document.querySelector('.timeline-view');
        const timeRangeSelect = document.querySelector('.time-range-select');
        
        if (!viewToggle || !chartView || !timelineView) {
            console.warn('成长轨迹控制元素未找到');
            return;
        }
        
        const viewButtons = viewToggle.querySelectorAll('.view-btn');
        
        if (!viewButtons || viewButtons.length === 0) {
            console.warn('视图按钮未找到');
            return;
        }
        
        // 确保viewToggle存在且有效
        if (!viewToggle || typeof viewToggle.querySelectorAll !== 'function') {
            console.error('viewToggle无效或querySelectorAll方法不存在');
            return;
        }
        
        viewButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const viewType = this.dataset.view;
                
                // 更新按钮状态
                viewButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // 切换视图
                if (viewType === 'chart') {
                    chartView.classList.add('active');
                    timelineView.classList.remove('active');
                    renderGrowthChart();
                } else {
                    chartView.classList.remove('active');
                    timelineView.classList.add('active');
                    renderTimeline();
                }
            });
        });
        
        // 时间范围切换
        if (timeRangeSelect) {
            timeRangeSelect.addEventListener('change', function() {
                const range = this.value;
                updateGrowthData(range);
            });
        }
        
        // 默认显示图表视图
        renderGrowthChart();
    } catch (error) {
        console.error('成长轨迹控制错误:', error);
    }
}

// 渲染成长图表
function renderGrowthChart() {
    const chartContainer = document.querySelector('.chart-view');
    if (!chartContainer) return;
    
    // 模拟图表数据
    const chartData = {
        labels: ['2023-01', '2023-03', '2023-05', '2023-07', '2023-09', '2023-11', '2024-01'],
        datasets: [
            {
                label: '教学能力',
                data: [75, 78, 82, 85, 88, 90, 92],
                color: '#3b82f6'
            },
            {
                label: '数字素养',
                data: [68, 72, 75, 80, 83, 87, 89],
                color: '#10b981'
            },
            {
                label: '课堂观察',
                data: [70, 73, 77, 81, 84, 86, 88],
                color: '#f59e0b'
            },
            {
                label: '核心素养',
                data: [72, 75, 78, 82, 85, 88, 91],
                color: '#ef4444'
            }
        ]
    };
    
    // 创建图表 HTML
    const chartHTML = `
        <div style="max-width: 800px; margin: 0 auto;">
            <canvas id="growthChart" width="800" height="400" style="max-width: 100%; height: auto;"></canvas>
            <div style="display: flex; justify-content: center; gap: 30px; margin-top: 30px; flex-wrap: wrap;">
                ${chartData.datasets.map(dataset => `
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <div style="width: 16px; height: 16px; border-radius: 50%; background: ${dataset.color};"></div>
                        <span style="font-size: 0.9rem; color: #6b7280;">${dataset.label}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    chartContainer.innerHTML = chartHTML;
    
    // 简单的图表绘制
    drawLineChart('growthChart', chartData);
}

// 绘制折线图
function drawLineChart(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 绘制网格
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // 垂直网格线
    for (let i = 0; i <= data.labels.length - 1; i++) {
        const x = padding + (i * (width - 2 * padding)) / (data.labels.length - 1);
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, height - padding);
        ctx.stroke();
    }
    
    // 水平网格线
    for (let i = 0; i <= 10; i++) {
        const y = padding + (i * (height - 2 * padding)) / 10;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // 绘制数据线
    data.datasets.forEach((dataset, index) => {
        ctx.strokeStyle = dataset.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        dataset.data.forEach((value, i) => {
            const x = padding + (i * (width - 2 * padding)) / (data.labels.length - 1);
            const y = height - padding - ((value - 60) * (height - 2 * padding)) / 40;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            // 绘制数据点
            ctx.fillStyle = dataset.color;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();
        });
        
        ctx.stroke();
    });
    
    // 绘制坐标轴标签
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    
    // X轴标签
    data.labels.forEach((label, i) => {
        const x = padding + (i * (width - 2 * padding)) / (data.labels.length - 1);
        ctx.fillText(label, x, height - padding + 20);
    });
    
    // Y轴标签
    ctx.textAlign = 'right';
    for (let i = 0; i <= 10; i++) {
        const y = height - padding - (i * (height - 2 * padding)) / 10;
        const value = 60 + (i * 40) / 10;
        ctx.fillText(Math.round(value), padding - 10, y + 4);
    }
}

// 渲染时间线
function renderTimeline() {
    const timelineContainer = document.querySelector('.timeline-container');
    if (!timelineContainer) return;
    
    const timelineData = [
        {
            date: '2024-01-15',
            title: '完成数字素养测评',
            description: '通过AI辅助的数字素养测评，获得85分成绩',
            status: 'completed'
        },
        {
            date: '2024-02-10',
            title: '参加AI教学培训',
            description: '完成AI辅助教学设计专项培训，获得结业证书',
            status: 'completed'
        },
        {
            date: '2024-03-05',
            title: '课堂观察评估',
            description: 'AI课堂观察分析显示教学互动质量提升显著',
            status: 'completed'
        },
        {
            date: '2024-04-01',
            title: '专业能力测评',
            description: '正在进行教师专业能力发展测评',
            status: 'current'
        },
        {
            date: '2024-05-15',
            title: '核心素养培训',
            description: '计划参加学生核心素养发展评价培训',
            status: 'pending'
        },
        {
            date: '2024-06-30',
            title: '年度发展总结',
            description: '完成年度教师专业发展总结报告',
            status: 'pending'
        }
    ];
    
    const timelineHTML = timelineData.map(item => `
        <div class="timeline-item">
            <div class="timeline-marker ${item.status}"></div>
            <div class="timeline-content">
                <div class="timeline-date">${item.date}</div>
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-desc">${item.description}</div>
            </div>
        </div>
    `).join('');
    
    timelineContainer.innerHTML = timelineHTML;
}

// 更新成长数据
function updateGrowthData(range) {
    // 根据时间范围更新数据
    console.log(`更新成长数据: ${range}`);
    // 这里可以添加实际的数据更新逻辑
}

// 对比分析标签切换
function initComparisonTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    if (!tabButtons.length || !tabPanels.length) return;
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 更新按钮状态
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 切换面板
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.dataset.tab === targetTab) {
                    panel.classList.add('active');
                }
            });
            
            // 渲染对应内容
            renderComparisonContent(targetTab);
        });
    });
    
    // 默认显示第一个标签
    renderComparisonContent('peer');
}

// 渲染对比内容
function renderComparisonContent(tabType) {
    const chartContainer = document.querySelector('.comparison-chart');
    const insightsContainer = document.querySelector('.comparison-insights');
    
    if (!chartContainer || !insightsContainer) return;
    
    let chartData, insights;
    
    switch (tabType) {
        case 'peer':
            chartData = {
                title: '与同行对比分析',
                data: {
                    labels: ['教学能力', '数字素养', '课堂观察', '核心素养', '教学设计', '评价能力'],
                    myData: [85, 89, 82, 88, 90, 86],
                    peerAvg: [78, 75, 79, 82, 84, 80],
                    top10: [92, 95, 90, 94, 96, 93]
                }
            };
            insights = [
                {
                    icon: 'trending-up',
                    title: '优势领域',
                    content: '您的教学设计和数字素养能力明显高于同行平均水平，建议继续保持并分享经验。'
                },
                {
                    icon: 'target',
                    title: '改进建议',
                    content: '课堂观察能力有提升空间，建议多参与AI辅助的课堂诊断培训。'
                },
                {
                    icon: 'award',
                    title: '发展目标',
                    content: '向行业前10%水平看齐，制定针对性的能力提升计划。'
                }
            ];
            break;
            
        case 'standard':
            chartData = {
                title: '与标准对比分析',
                data: {
                    labels: ['专业理念', '专业知识', '专业能力', '专业发展', '师德修养'],
                    myData: [88, 85, 82, 90, 95],
                    standard: [80, 80, 80, 80, 80],
                    advanced: [90, 90, 90, 90, 90]
                }
            };
            insights = [
                {
                    icon: 'check-circle',
                    title: '达标情况',
                    content: '您在所有标准维度上都达到了基本要求，师德修养表现尤为突出。'
                },
                {
                    icon: 'star',
                    title: '高级标准',
                    content: '在专业能力和专业理念方面接近高级标准，建议重点突破。'
                }
            ];
            break;
            
        case 'history':
            chartData = {
                title: '历史发展趋势',
                data: {
                    labels: ['2023-Q1', '2023-Q2', '2023-Q3', '2023-Q4', '2024-Q1'],
                    teaching: [75, 78, 82, 85, 88],
                    digital: [68, 72, 75, 80, 83],
                    observation: [70, 73, 77, 81, 84]
                }
            };
            insights = [
                {
                    icon: 'chart-line',
                    title: '成长趋势',
                    content: '过去一年中，您的各项能力指标都呈现稳步上升趋势。'
                },
                {
                    icon: 'rocket',
                    title: '发展速度',
                    content: '数字素养能力提升最为显著，建议继续保持学习热情。'
                }
            ];
            break;
    }
    
    // 渲染图表
    chartContainer.innerHTML = `
        <h4 style="margin-bottom: 30px; text-align: center;">${chartData.title}</h4>
        <canvas id="comparisonChart" width="600" height="300" style="max-width: 100%; height: auto;"></canvas>
    `;
    
    // 绘制对比图表
    drawComparisonChart('comparisonChart', chartData.data, tabType);
    
    // 渲染洞察
    insightsContainer.innerHTML = insights.map(insight => `
        <div class="insight-item">
            <div class="insight-icon">
                <img src="https://unpkg.com/lucide-static@latest/icons/${insight.icon}.svg" alt="${insight.title}">
            </div>
            <div class="insight-content">
                <h4>${insight.title}</h4>
                <p>${insight.content}</p>
            </div>
        </div>
    `).join('');
}

// 绘制对比图表
function drawComparisonChart(canvasId, data, type) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 根据类型绘制不同的图表
    if (type === 'history') {
        drawLineChart(canvasId, {
            labels: data.labels,
            datasets: [
                { label: '教学能力', data: data.teaching, color: '#3b82f6' },
                { label: '数字素养', data: data.digital, color: '#10b981' },
                { label: '课堂观察', data: data.observation, color: '#f59e0b' }
            ]
        });
    } else {
        // 绘制雷达图或柱状图
        drawBarChart(canvasId, data, type);
    }
}

// 绘制柱状图
function drawBarChart(canvasId, data, type) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    const categories = data.labels;
    const barWidth = (width - 2 * padding) / (categories.length * 2);
    const maxValue = 100;
    
    // 绘制网格
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
        const y = height - padding - (i * (height - 2 * padding)) / 5;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
        
        // Y轴标签
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        ctx.fillText((i * 20).toString(), padding - 10, y + 4);
    }
    
    // 绘制柱状图
    categories.forEach((category, i) => {
        const x = padding + i * 2 * barWidth;
        
        if (type === 'peer') {
            // 我的数据
            const myHeight = (data.myData[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x, height - padding - myHeight, barWidth * 0.8, myHeight);
            
            // 同行平均
            const peerHeight = (data.peerAvg[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#10b981';
            ctx.fillRect(x + barWidth, height - padding - peerHeight, barWidth * 0.8, peerHeight);
            
            // 前10%
            const topHeight = (data.top10[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(x + 2 * barWidth, height - padding - topHeight, barWidth * 0.8, topHeight);
        } else if (type === 'standard') {
            // 我的数据
            const myHeight = (data.myData[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x, height - padding - myHeight, barWidth * 0.8, myHeight);
            
            // 标准线
            const standardHeight = (data.standard[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(x + barWidth, height - padding - standardHeight, barWidth * 0.8, standardHeight);
            
            // 高级标准
            const advancedHeight = (data.advanced[i] * (height - 2 * padding)) / maxValue;
            ctx.fillStyle = '#10b981';
            ctx.fillRect(x + 2 * barWidth, height - padding - advancedHeight, barWidth * 0.8, advancedHeight);
        }
        
        // X轴标签
        ctx.fillStyle = '#374151';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(category, x + barWidth, height - padding + 20);
    });
}

// 任务进度控制
function initTaskProgress() {
    const taskItems = document.querySelectorAll('.task-item');
    
    taskItems.forEach(item => {
        const checkbox = item.querySelector('.task-checkbox');
        if (!checkbox) return;
        
        checkbox.addEventListener('click', function() {
            const currentStatus = item.classList.contains('completed') ? 'pending' : 'completed';
            
            // 更新状态
            item.classList.remove('completed', 'in-progress', 'pending');
            item.classList.add(currentStatus);
            
            // 更新复选框状态
            if (currentStatus === 'completed') {
                this.innerHTML = '<img src="https://unpkg.com/lucide-static@latest/icons/check.svg" alt="完成">';
            } else {
                this.innerHTML = '';
            }
            
            // 更新进度
            updatePlanProgress();
            
            // 显示通知
            showNotification(
                currentStatus === 'completed' ? '任务已完成' : '任务已重置',
                currentStatus === 'completed' ? 'success' : 'info'
            );
        });
    });
}

// 更新计划进度
function updatePlanProgress() {
    const taskItems = document.querySelectorAll('.task-item');
    const completedTasks = document.querySelectorAll('.task-item.completed');
    const progress = (completedTasks.length / taskItems.length) * 100;
    
    // 可以添加进度条更新逻辑
    console.log(`发展规划进度: ${progress.toFixed(1)}%`);
}

// 成就系统
function initAchievements() {
    const achievementCards = document.querySelectorAll('.achievement-card');
    
    achievementCards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('earned')) {
                showAchievementDetail(this);
            } else {
                showAchievementHint(this);
            }
        });
    });
}

// 显示成就详情
function showAchievementDetail(card) {
    const title = card.querySelector('h4').textContent;
    const description = card.querySelector('p').textContent;
    const date = card.querySelector('.achievement-date').textContent;
    
    showModal({
        title: `成就详情: ${title}`,
        content: `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px;">🏆</div>
                <h3>${title}</h3>
                <p style="color: #6b7280; margin: 15px 0;">${description}</p>
                <p style="color: #10b981; font-weight: 500;">获得时间: ${date}</p>
            </div>
        `,
        buttons: [
            { text: '分享成就', action: () => shareAchievement(title), variant: 'primary' },
            { text: '关闭', action: () => closeModal(), variant: 'outline' }
        ]
    });
}

// 显示成就提示
function showAchievementHint(card) {
    const title = card.querySelector('h4').textContent;
    const progress = card.querySelector('.achievement-progress').textContent;
    
    showModal({
        title: `成就进度: ${title}`,
        content: `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px; opacity: 0.5;">🔒</div>
                <h3>${title}</h3>
                <p style="color: #f59e0b; font-weight: 500; margin: 15px 0;">${progress}</p>
                <p style="color: #6b7280;">继续努力，完成相关任务即可解锁此成就！</p>
            </div>
        `,
        buttons: [
            { text: '查看任务', action: () => {
                closeModal();
                document.querySelector('.development-plan').scrollIntoView({ behavior: 'smooth' });
            }, variant: 'primary' },
            { text: '关闭', action: () => closeModal(), variant: 'outline' }
        ]
    });
}

// 分享成就
function shareAchievement(title) {
    if (navigator.share) {
        navigator.share({
            title: '我的教师发展成就',
            text: `我在TeachSeek平台上获得了成就: ${title}`,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(`我在TeachSeek平台上获得了成就: ${title}`);
        showNotification('成就信息已复制到剪贴板', 'success');
    }
    closeModal();
}

// 数据动画
function initDataAnimations() {
    // 数字动画
    const animateNumbers = () => {
        const numbers = document.querySelectorAll('.stat-number, .summary-value');
        
        numbers.forEach(number => {
            const finalValue = parseInt(number.textContent);
            let currentValue = 0;
            const increment = finalValue / 50;
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                number.textContent = Math.floor(currentValue);
            }, 30);
        });
    };
    
    // 使用 Intersection Observer 触发动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.disconnect();
            }
        });
    });
    
    const firstStat = document.querySelector('.stat-number');
    if (firstStat) {
        observer.observe(firstStat);
    }
}

// 响应式处理
function initResponsive() {
    // 监听窗口大小变化
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // 重新渲染图表
            const activeChart = document.querySelector('canvas');
            if (activeChart) {
                const chartId = activeChart.id;
                if (chartId === 'growthChart') {
                    renderGrowthChart();
                } else if (chartId === 'comparisonChart') {
                    const activeTab = document.querySelector('.tab-btn.active');
                    if (activeTab) {
                        renderComparisonContent(activeTab.dataset.tab);
                    }
                }
            }
        }, 250);
    });
}

// 工具提示
function initTooltips() {
    // 为徽章添加工具提示
    const badges = document.querySelectorAll('.badge-item');
    
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const tooltip = this.querySelector('.badge-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';
            }
        });
        
        badge.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.badge-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.visibility = 'hidden';
            }
        });
    });
}

// 搜索功能
function initSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '搜索测评记录、培训记录...';
    searchInput.className = 'search-input';
    searchInput.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 10px 15px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        background: white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        z-index: 100;
        width: 250px;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(searchInput);
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        searchContent(query);
    });
    
    searchInput.addEventListener('focus', function() {
        this.style.width = '300px';
        this.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
    });
    
    searchInput.addEventListener('blur', function() {
        if (!this.value) {
            this.style.width = '250px';
            this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
    });
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            searchInput.focus();
        }
    });
}

// 搜索内容
function searchContent(query) {
    if (!query) {
        // 清除高亮
        clearHighlights();
        return;
    }
    
    // 清除之前的高亮
    clearHighlights();
    
    // 搜索并高亮匹配的内容
    const searchableElements = document.querySelectorAll('.timeline-title, .timeline-desc, .assessment-info h4, .assessment-info p, .training-content h4, .training-content p');
    
    searchableElements.forEach(element => {
        const text = element.textContent;
        if (text.toLowerCase().includes(query)) {
            highlightText(element, query);
            element.closest('.timeline-item, .assessment-card, .training-item')?.classList.add('search-highlight');
        }
    });
    
    // 滚动到第一个匹配项
    const firstMatch = document.querySelector('.search-highlight');
    if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// 高亮文本
function highlightText(element, query) {
    const text = element.textContent;
    const regex = new RegExp(`(${query})`, 'gi');
    const highlightedText = text.replace(regex, '<mark>$1</mark>');
    
    if (element.innerHTML !== highlightedText) {
        element.innerHTML = highlightedText;
    }
}

// 清除高亮
function clearHighlights() {
    document.querySelectorAll('mark').forEach(mark => {
        mark.outerHTML = mark.innerHTML;
    });
    
    document.querySelectorAll('.search-highlight').forEach(element => {
        element.classList.remove('search-highlight');
    });
}

// 导出功能
function initExport() {
    const exportBtn = document.querySelector('.btn-outline[href="#export"]');
    if (!exportBtn) return;
    
    exportBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showExportOptions();
    });
}

// 显示导出选项
function showExportOptions() {
    showModal({
        title: '导出成长档案',
        content: `
            <div style="padding: 20px;">
                <h4 style="margin-bottom: 15px;">选择导出内容</h4>
                <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
                    <label style="display: flex; align-items: center; gap: 8px;">
                        <input type="checkbox" id="export-profile" checked>
                        <span>个人画像</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px;">
                        <input type="checkbox" id="export-trajectory" checked>
                        <span>成长轨迹</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px;">
                        <input type="checkbox" id="export-assessments" checked>
                        <span>测评记录</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px;">
                        <input type="checkbox" id="export-trainings" checked>
                        <span>培训记录</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 8px;">
                        <input type="checkbox" id="export-achievements" checked>
                        <span>成就展示</span>
                    </label>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px;">导出格式:</label>
                    <select id="export-format" style="width: 100%; padding: 8px; border: 1px solid #e5e7eb; border-radius: 4px;">
                        <option value="pdf">PDF 文档</option>
                        <option value="word">Word 文档</option>
                        <option value="excel">Excel 表格</option>
                    </select>
                </div>
            </div>
        `,
        buttons: [
            { 
                text: '开始导出', 
                action: () => {
                    performExport();
                    closeModal();
                }, 
                variant: 'primary' 
            },
            { text: '取消', action: () => closeModal(), variant: 'outline' }
        ]
    });
}

// 执行导出
function performExport() {
    const format = document.getElementById('export-format').value;
    const selectedContent = {
        profile: document.getElementById('export-profile').checked,
        trajectory: document.getElementById('export-trajectory').checked,
        assessments: document.getElementById('export-assessments').checked,
        trainings: document.getElementById('export-trainings').checked,
        achievements: document.getElementById('export-achievements').checked
    };
    
    // 模拟导出过程
    showNotification('正在准备导出文件...', 'info');
    
    setTimeout(() => {
        // 创建模拟下载
        const link = document.createElement('a');
        link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`成长档案导出文件\n格式: ${format}\n内容: ${JSON.stringify(selectedContent, null, 2)}`);
        link.download = `成长档案.${format}`;
        link.click();
        
        showNotification('导出成功！文件已下载到本地', 'success');
    }, 2000);
}

// 分享功能
function initShare() {
    const shareBtn = document.querySelector('.btn-outline[href="#share"]');
    if (!shareBtn) return;
    
    shareBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showShareOptions();
    });
}

// 显示分享选项
function showShareOptions() {
    showModal({
        title: '分享成长档案',
        content: `
            <div style="padding: 20px; text-align: center;">
                <p style="margin-bottom: 20px;">选择分享方式:</p>
                <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 20px;">
                    <button class="share-btn" data-platform="wechat" style="padding: 15px; border: 1px solid #e5e7eb; border-radius: 8px; background: white; cursor: pointer;">
                        <div style="font-size: 2rem; margin-bottom: 5px;">💬</div>
                        <div>微信</div>
                    </button>
                    <button class="share-btn" data-platform="email" style="padding: 15px; border: 1px solid #e5e7eb; border-radius: 8px; background: white; cursor: pointer;">
                        <div style="font-size: 2rem; margin-bottom: 5px;">📧</div>
                        <div>邮件</div>
                    </button>
                    <button class="share-btn" data-platform="link" style="padding: 15px; border: 1px solid #e5e7eb; border-radius: 8px; background: white; cursor: pointer;">
                        <div style="font-size: 2rem; margin-bottom: 5px;">🔗</div>
                        <div>链接</div>
                    </button>
                </div>
                <div style="margin-top: 20px;">
                    <label style="display: flex; align-items: center; gap: 8px; justify-content: center;">
                        <input type="checkbox" id="share-anonymous">
                        <span>匿名分享</span>
                    </label>
                </div>
            </div>
        `,
        buttons: [
            { text: '关闭', action: () => closeModal(), variant: 'outline' }
        ]
    });
    
    // 绑定分享按钮事件
    setTimeout(() => {
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const platform = this.dataset.platform;
                const anonymous = document.getElementById('share-anonymous').checked;
                performShare(platform, anonymous);
            });
        });
    }, 100);
}

// 执行分享
function performShare(platform, anonymous) {
    const shareText = anonymous ? 
        '查看这份优秀的教师成长档案' : 
        '查看我在TeachSeek平台上的成长档案';
    
    const shareUrl = window.location.href;
    
    switch (platform) {
        case 'wechat':
            // 复制分享文本
            navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
            showNotification('分享内容已复制到剪贴板，请在微信中粘贴分享', 'success');
            break;
            
        case 'email':
            // 打开邮件客户端
            window.location.href = `mailto:?subject=教师成长档案分享&body=${encodeURIComponent(shareText + '\n' + shareUrl)}`;
            break;
            
        case 'link':
            // 复制链接
            navigator.clipboard.writeText(shareUrl);
            showNotification('链接已复制到剪贴板', 'success');
            break;
    }
    
    closeModal();
}

// 模态框功能
function showModal(options) {
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${options.title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${options.content}
            </div>
            <div class="modal-footer">
                ${options.buttons.map(btn => `
                    <button class="btn btn-${btn.variant}" onclick="${btn.action}">
                        ${btn.text}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 添加样式
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        .modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }
        .modal-content {
            background: white;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        .modal-overlay.active .modal-content {
            transform: scale(1);
        }
        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px;
            border-bottom: 1px solid #e5e7eb;
        }
        .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #6b7280;
        }
        .modal-body {
            padding: 20px;
        }
        .modal-footer {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
            padding: 20px;
            border-top: 1px solid #e5e7eb;
        }
        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        .btn-primary {
            background: #3b82f6;
            color: white;
        }
        .btn-outline {
            background: white;
            color: #374151;
            border: 1px solid #d1d5db;
        }
        .btn:hover {
            transform: translateY(-1px);
        }
    `;
    document.head.appendChild(modalStyle);
    
    // 显示模态框
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    // 绑定关闭事件
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// 关闭模态框
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// 通知系统
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <img src="https://unpkg.com/lucide-static@latest/icons/${getNotificationIcon(type)}.svg" alt="${type}" style="width: 20px; height: 20px;">
            <span>${message}</span>
        </div>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; font-size: 18px; cursor: pointer;">&times;</button>
    `;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
        border-left: 4px solid ${getNotificationColor(type)};
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// 获取通知图标
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'x-circle',
        warning: 'alert-triangle',
        info: 'info'
    };
    return icons[type] || 'info';
}

// 获取通知颜色
function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// 添加一些额外的样式
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .search-highlight {
        animation: highlight 1s ease-in-out;
    }
    
    @keyframes highlight {
        0% { background-color: #fef3c7; }
        100% { background-color: transparent; }
    }
    
    mark {
        background-color: #fef3c7;
        padding: 2px 4px;
        border-radius: 3px;
    }
    
    .badge-tooltip {
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        background: #1f2937;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.875rem;
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        margin-bottom: 10px;
        z-index: 100;
    }
    
    .badge-tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 5px solid transparent;
        border-top-color: #1f2937;
    }
`;
document.head.appendChild(additionalStyles);

// 雷达图初始化
function initRadarChart() {
    try {
        console.log('开始初始化雷达图...');
        
        // 等待Chart.js加载完成，最多等待2秒
        if (typeof Chart === 'undefined') {
            console.log('Chart.js尚未加载，等待加载...');
            if (window.chartRetryCount === undefined) {
                window.chartRetryCount = 0;
            }
            if (window.chartRetryCount < 20) { // 最多重试20次，每次100ms
                window.chartRetryCount++;
                setTimeout(initRadarChart, 100);
                return;
            } else {
                console.warn('Chart.js加载超时，使用备用雷达图');
                createFallbackRadarChart();
                return;
            }
        }
        
        const radarCtx = document.getElementById('abilityRadar');
        if (!radarCtx) {
            console.warn('雷达图canvas元素未找到');
            return;
        }
        
        console.log('找到雷达图canvas元素，开始创建图表...');
        
        // 显示canvas，隐藏加载状态
        radarCtx.style.display = 'block';
        const loadingElement = document.getElementById('radar-loading');
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        
        const abilityRadar = new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['数字素养', '专业能力', '专业素养', '专业发展', '专业技能', '专业知识', '评价能力'],
                datasets: [
                    {
                        label: '当前水平',
                        data: [85, 78, 88, 82, 90, 80],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.2)',
                        pointBackgroundColor: '#3b82f6',
                        pointBorderColor: '#3b82f6',
                        pointHoverBackgroundColor: '#3b82f6',
                        pointHoverBorderColor: '#3b82f6'
                    },
                    {
                        label: '目标水平',
                        data: [92, 85, 95, 90, 94, 88],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.2)',
                        pointBackgroundColor: '#ef4444',
                        pointBorderColor: '#ef4444',
                        pointHoverBackgroundColor: '#ef4444',
                        pointHoverBorderColor: '#ef4444'
                    },
                    {
                        label: '同行平均',
                        data: [78, 80, 75, 76, 82, 79],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        pointBackgroundColor: '#10b981',
                        pointBorderColor: '#10b981',
                        pointHoverBackgroundColor: '#10b981',
                        pointHoverBorderColor: '#10b981'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 0 // 禁用动画以加快渲染
                },
                plugins: {
                    legend: {
                        display: false // 隐藏默认图例，使用自定义图例
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            display: true,
                            color: '#e5e7eb'
                        },
                        grid: {
                            color: '#e5e7eb'
                        },
                        pointLabels: {
                            color: '#374151',
                            font: {
                                size: 11,
                                family: 'Inter, sans-serif'
                            }
                        },
                        ticks: {
                            display: false
                        },
                        suggestedMin: 60,
                        suggestedMax: 100
                    }
                },
                elements: {
                    line: {
                        borderWidth: 2
                    },
                    point: {
                        radius: 4,
                        hoverRadius: 6
                    }
                },
                interaction: {
                    intersect: false
                }
            }
        });
        
        console.log('雷达图初始化完成');
        
        // 存储图表实例以便后续使用
        window.abilityRadarChart = abilityRadar;
        
    } catch (error) {
        console.error('雷达图初始化错误:', error);
        showChartError();
    }
}

// 显示图表错误信息
function showChartError() {
    const loadingElement = document.getElementById('radar-loading');
    if (loadingElement) {
        loadingElement.innerHTML = `
            <div style="text-align: center; color: #ef4444;">
                <div style="font-size: 48px; margin-bottom: 16px;">⚠️</div>
                <p style="font-size: 16px; margin-bottom: 8px;">图表加载失败</p>
                <p style="font-size: 14px; color: #6b7280;">请刷新页面重试</p>
                <button onclick="location.reload()" style="
                    margin-top: 16px;
                    padding: 8px 16px;
                    background: #3b82f6;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                ">刷新页面</button>
            </div>
        `;
    }
}

// 创建备用雷达图（使用CSS和HTML）
function createFallbackRadarChart() {
    const radarCtx = document.getElementById('abilityRadar');
    if (!radarCtx) return;
    
    const loadingElement = document.getElementById('radar-loading');
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
    
    radarCtx.style.display = 'block';
    
    // 使用Canvas 2D API绘制简单的雷达图
    const ctx = radarCtx.getContext('2d');
    const centerX = radarCtx.width / 2;
    const centerY = radarCtx.height / 2;
    const radius = 150;
    
    // 清空画布
    ctx.clearRect(0, 0, radarCtx.width, radarCtx.height);
    
    // 优化绘制：减少网格线数量
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // 只绘制3个同心圆，减少绘制复杂度
    for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, (radius * i) / 3, 0, 2 * Math.PI);
        ctx.stroke();
    }
    
    // 绘制轴线 - 减少标签绘制
    const labels = ['数字素养', '专业能力', '专业素养', '专业发展', '专业技能', '专业知识', '评价能力'];
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        if (i === 0) {
            ctx.moveTo(centerX, centerY);
        }
        ctx.lineTo(x, y);
        ctx.moveTo(centerX, centerY);
    }
    ctx.stroke();
    
    // 批量绘制标签
    ctx.fillStyle = '#374151';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        ctx.fillText(labels[i], x + Math.cos(angle) * 20, y + Math.sin(angle) * 20);
    }
    
    // 绘制当前水平数据（蓝色）
    const currentData = [85, 78, 88, 82, 90, 80];
    ctx.strokeStyle = '#3b82f6';
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    for (let i = 0; i < currentData.length; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const value = (currentData[i] - 60) / 40; // 标准化到0-1
        const x = centerX + Math.cos(angle) * radius * value;
        const y = centerY + Math.sin(angle) * radius * value;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // 绘制目标水平数据（红色）
    const targetData = [92, 85, 95, 90, 94, 88];
    ctx.strokeStyle = '#ef4444';
    ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    for (let i = 0; i < targetData.length; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const value = (targetData[i] - 60) / 40; // 标准化到0-1
        const x = centerX + Math.cos(angle) * radius * value;
        const y = centerY + Math.sin(angle) * radius * value;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // 绘制同行平均数据（绿色）
    const peerData = [78, 80, 75, 76, 82, 79];
    ctx.strokeStyle = '#10b981';
    ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    for (let i = 0; i < peerData.length; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
        const value = (peerData[i] - 60) / 40; // 标准化到0-1
        const x = centerX + Math.cos(angle) * radius * value;
        const y = centerY + Math.sin(angle) * radius * value;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    console.log('备用雷达图绘制完成');
}