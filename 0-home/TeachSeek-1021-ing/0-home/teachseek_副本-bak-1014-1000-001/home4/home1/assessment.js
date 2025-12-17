// 测评中心页面专属JavaScript功能

document.addEventListener('DOMContentLoaded', function() {
    // 初始化测评中心功能
    initializeAssessmentCenter();
    
    // 初始化模态框功能
    initializeModals();
    
    // 初始化对比分析功能
    initializeComparisonAnalysis();
    
    // 初始化快速测评功能
    initializeQuickAssessment();
});

// 测评中心主要功能
function initializeAssessmentCenter() {
    // 测评项目交互
    const assessmentItems = document.querySelectorAll('.assessment-item');
    
    assessmentItems.forEach(item => {
        const startBtn = item.querySelector('.btn-primary');
        const viewReportBtn = item.querySelector('.btn-outline:not([disabled])');
        
        if (startBtn) {
            startBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const assessmentType = this.textContent.trim();
                openAssessmentModal(assessmentType, item);
            });
        }
        
        if (viewReportBtn && viewReportBtn.textContent.includes('查看')) {
            viewReportBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showAssessmentReport(this.closest('.assessment-item'));
            });
        }
    });
    
    // 查看历史报告按钮
    const viewReportsBtn = document.getElementById('viewReportsBtn');
    if (viewReportsBtn) {
        viewReportsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showAllReports();
        });
    }
    
    // 进度条动画
    animateProgressBars();
    
    // 报告卡片悬停效果
    const reportCards = document.querySelectorAll('.report-card');
    reportCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        });
    });
}

// 模态框功能
function initializeModals() {
    const modal = document.getElementById('assessmentModal');
    const modalClose = document.querySelector('.modal-close');
    const cancelBtn = document.getElementById('cancelAssessment');
    const startBtn = document.getElementById('startAssessment');
    
    // 关闭模态框
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }
    
    // 点击模态框外部关闭
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // 开始测评
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            startAssessment();
            closeModal();
        });
    }
}

// 打开测评模态框
function openAssessmentModal(assessmentType, item) {
    const modal = document.getElementById('assessmentModal');
    const title = document.getElementById('assessmentTitle');
    const description = document.getElementById('assessmentDescription');
    
    // 根据测评类型设置内容
    const assessmentData = getAssessmentData(assessmentType);
    
    if (title) title.textContent = assessmentData.title;
    if (description) description.textContent = assessmentData.description;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 保存当前测评类型到全局变量
    window.currentAssessmentType = assessmentType;
}

// 获取测评数据
function getAssessmentData(type) {
    const data = {
        '开始测评': {
            title: '教学设计能力测评',
            description: '评估您的课程设计、教学目标制定、教学活动规划等核心能力。'
        },
        '继续测评': {
            title: '教学实施能力测评',
            description: '评估您的课堂组织、教学方法运用、师生互动等实践能力。'
        },
        '重新测评': {
            title: '教学能力综合测评',
            description: '重新评估您的教学能力发展现状，获得最新的分析报告。'
        }
    };
    
    return data[type] || data['开始测评'];
}

// 开始测评
function startAssessment() {
    const assessmentType = window.currentAssessmentType || '开始测评';
    
    // 显示加载状态
    showLoading('正在启动测评...');
    
    // 模拟测评启动过程
    setTimeout(() => {
        hideLoading();
        
        // 显示成功消息
        showNotification('测评已启动，请按照指引完成测评', 'success');
        
        // 模拟跳转到测评页面
        console.log(`启动测评类型: ${assessmentType}`);
        
        // 更新UI状态
        updateAssessmentStatus(assessmentType);
    }, 1500);
}

// 更新测评状态
function updateAssessmentStatus(type) {
    const items = document.querySelectorAll('.assessment-item');
    
    items.forEach(item => {
        const startBtn = item.querySelector('.btn-primary');
        const status = item.querySelector('.item-status');
        
        if (startBtn && startBtn.textContent.includes(type)) {
            if (status) {
                status.className = 'item-status in-progress';
                status.innerHTML = `
                    <img src="https://unpkg.com/lucide-static@latest/icons/clock.svg" alt="">
                    <span>进行中</span>
                `;
            }
            
            if (startBtn) {
                startBtn.textContent = '继续测评';
            }
            
            // 更新进度条
            const progressFill = item.querySelector('.progress-fill');
            const progressText = item.querySelector('.progress-text');
            
            if (progressFill && progressText) {
                let currentProgress = parseInt(progressText.textContent) || 0;
                if (currentProgress === 0) {
                    animateProgress(progressFill, progressText, 10);
                }
            }
        }
    });
}

// 对比分析功能
function initializeComparisonAnalysis() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 更新按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 更新面板显示
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `${targetTab}-tab`) {
                    panel.classList.add('active');
                }
            });
            
            // 加载对应的图表数据
            loadChartData(targetTab);
        });
    });
    
    // 初始化第一个图表
    loadChartData('personal');
}

// 加载图表数据
function loadChartData(tabType) {
    const chartContainer = document.querySelector(`#${tabType}-tab .chart-container`);
    
    if (!chartContainer) return;
    
    // 显示加载状态
    chartContainer.innerHTML = '<div class="loading"></div>';
    
    // 模拟数据加载
    setTimeout(() => {
        const chartData = getChartData(tabType);
        renderChart(chartContainer, chartData);
    }, 800);
}

// 获取图表数据
function getChartData(type) {
    const data = {
        personal: {
            title: '个人成长趋势',
            labels: ['9月', '10月', '11月', '12月', '1月'],
            datasets: [{
                label: '教学设计能力',
                data: [75, 78, 82, 84, 85],
                color: '#2563eb'
            }, {
                label: '教学实施能力',
                data: [70, 73, 76, 79, 82],
                color: '#dc2626'
            }, {
                label: '数字素养',
                data: [65, 68, 72, 75, 78],
                color: '#059669'
            }]
        },
        peer: {
            title: '同行对比分析',
            labels: ['教学设计', '教学实施', '数字素养', '课堂观察', '评价能力'],
            datasets: [{
                label: '我的得分',
                data: [85, 82, 78, 75, 80],
                color: '#2563eb'
            }, {
                label: '同行平均',
                data: [76, 78, 77, 73, 77],
                color: '#6b7280'
            }]
        },
        standard: {
            title: '标准达成情况',
            labels: ['基础标准', '中级标准', '高级标准', '专家标准'],
            datasets: [{
                label: '达成度',
                data: [100, 95, 85, 65],
                color: '#2563eb'
            }]
        }
    };
    
    return data[type] || data.personal;
}

// 渲染图表（简化版本）
function renderChart(container, data) {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    canvas.id = `${data.title.toLowerCase().replace(/\s+/g, '')}Chart`;
    
    container.innerHTML = '';
    container.appendChild(canvas);
    
    // 简单的图表渲染
    const ctx = canvas.getContext('2d');
    
    // 绘制背景
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制标题
    ctx.fillStyle = '#1f2937';
    ctx.font = '16px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(data.title, canvas.width / 2, 30);
    
    // 绘制简单的柱状图
    const barWidth = canvas.width / (data.labels.length * data.datasets.length + data.labels.length + 1);
    const maxValue = Math.max(...data.datasets.flatMap(d => d.data));
    const chartHeight = 200;
    const chartTop = 60;
    
    data.labels.forEach((label, labelIndex) => {
        data.datasets.forEach((dataset, datasetIndex) => {
            const value = dataset.data[labelIndex];
            const barHeight = (value / maxValue) * chartHeight;
            const x = (labelIndex * (data.datasets.length + 1) + datasetIndex + 1) * barWidth;
            const y = chartTop + chartHeight - barHeight;
            
            // 绘制柱子
            ctx.fillStyle = dataset.color;
            ctx.fillRect(x, y, barWidth * 0.8, barHeight);
            
            // 绘制数值
            ctx.fillStyle = '#374151';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(value.toString(), x + (barWidth * 0.8) / 2, y - 5);
        });
        
        // 绘制标签
        ctx.fillStyle = '#6b7280';
        ctx.font = '11px Inter';
        ctx.textAlign = 'center';
        const labelX = (labelIndex * (data.datasets.length + 1) + (data.datasets.length + 1) / 2) * barWidth;
        ctx.fillText(label, labelX, chartTop + chartHeight + 20);
    });
    
    // 绘制图例
    data.datasets.forEach((dataset, index) => {
        const legendY = chartTop + chartHeight + 40;
        const legendX = 50 + index * 100;
        
        // 颜色块
        ctx.fillStyle = dataset.color;
        ctx.fillRect(legendX, legendY, 12, 12);
        
        // 文字
        ctx.fillStyle = '#374151';
        ctx.font = '12px Inter';
        ctx.textAlign = 'left';
        ctx.fillText(dataset.label, legendX + 18, legendY + 9);
    });
}

// 快速测评功能
function initializeQuickAssessment() {
    const startBtn = document.getElementById('startQuickAssessment');
    const subjectSelect = document.getElementById('quickSubject');
    const gradeSelect = document.getElementById('quickGrade');
    
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            const subject = subjectSelect ? subjectSelect.value : '';
            const grade = gradeSelect ? gradeSelect.value : '';
            
            if (!subject || !grade) {
                showNotification('请选择教学科目和年级', 'warning');
                return;
            }
            
            startQuickAssessment(subject, grade);
        });
    }
}

// 开始快速测评
function startQuickAssessment(subject, grade) {
    showLoading('正在生成快速测评...');
    
    // 模拟生成快速测评
    setTimeout(() => {
        hideLoading();
        
        // 显示快速测评结果
        showQuickAssessmentResult(subject, grade);
    }, 1000);
}

// 显示快速测评结果
function showQuickAssessmentResult(subject, grade) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">快速测评结果</h3>
                <button class="modal-close">
                    <img src="https://unpkg.com/lucide-static@latest/icons/x.svg" alt="关闭">
                </button>
            </div>
            <div class="modal-body">
                <div class="quick-result">
                    <h4>基于您的选择，为您推荐以下测评：</h4>
                    <div class="recommended-assessments">
                        <div class="recommended-item">
                            <h5>${getSubjectName(subject)}教学设计能力测评</h5>
                            <p>针对${getGradeName(grade)}特点设计的教学能力评估</p>
                            <button class="btn btn-primary">开始测评</button>
                        </div>
                        <div class="recommended-item">
                            <h5>${getGradeName(grade)}数字素养测评</h5>
                            <p>适合${getGradeName(grade)}教师的数字化教学能力评估</p>
                            <button class="btn btn-outline">了解更多</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // 绑定关闭事件
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.remove();
            document.body.style.overflow = '';
        });
    }
    
    // 点击外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
}

// 获取科目名称
function getSubjectName(code) {
    const subjects = {
        chinese: '语文',
        math: '数学',
        english: '英语',
        physics: '物理',
        chemistry: '化学',
        biology: '生物',
        history: '历史',
        geography: '地理',
        politics: '政治',
        other: '其他'
    };
    return subjects[code] || '综合';
}

// 获取年级名称
function getGradeName(code) {
    const grades = {
        primary1: '小学一年级',
        primary2: '小学二年级',
        primary3: '小学三年级',
        primary4: '小学四年级',
        primary5: '小学五年级',
        primary6: '小学六年级',
        junior1: '初中一年级',
        junior2: '初中二年级',
        junior3: '初中三年级',
        senior1: '高中一年级',
        senior2: '高中二年级',
        senior3: '高中三年级'
    };
    return grades[code] || code;
}

// 显示测评报告
function showAssessmentReport(item) {
    const title = item.querySelector('.item-title').textContent;
    const score = item.querySelector('.progress-text').textContent;
    
    showNotification(`正在生成《${title}》报告...`, 'info');
    
    // 模拟报告生成
    setTimeout(() => {
        showNotification(`《${title}》报告已生成，得分：${score}`, 'success');
        
        // 模拟跳转到报告详情页
        console.log(`查看报告: ${title}`);
    }, 1000);
}

// 显示所有报告
function showAllReports() {
    showNotification('正在加载历史报告...', 'info');
    
    setTimeout(() => {
        showNotification('历史报告已加载完成', 'success');
        
        // 滚动到报告区域
        const reportsSection = document.querySelector('.recent-reports');
        if (reportsSection) {
            reportsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 500);
}

// 进度条动画
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-out';
            bar.style.width = width;
        }, 300);
    });
}

// 动画进度更新
function animateProgress(progressFill, progressText, targetValue) {
    let currentValue = 0;
    const increment = targetValue / 50;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        
        progressFill.style.width = currentValue + '%';
        progressText.textContent = Math.round(currentValue) + '%';
    }, 30);
}

// 显示加载状态
function showLoading(message = '加载中...') {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="loading"></div>
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(loading);
}

// 隐藏加载状态
function hideLoading() {
    const loading = document.querySelector('.loading-overlay');
    if (loading) {
        loading.remove();
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // 自动关闭
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    // 手动关闭
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
    }
}

// 添加CSS样式
const additionalStyles = `
.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.loading-content {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.loading-content .loading {
    margin: 0 auto 1rem;
}

.loading-content p {
    margin: 0;
    color: var(--text-primary);
    font-weight: 500;
}

.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
}

.notification-success {
    border-left: 4px solid #059669;
}

.notification-warning {
    border-left: 4px solid #d97706;
}

.notification-info {
    border-left: 4px solid #2563eb;
}

.notification-error {
    border-left: 4px solid #dc2626;
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: var(--text-secondary);
    padding: 0;
    line-height: 1;
}

.notification-close:hover {
    color: var(--text-primary);
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100%);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.quick-result {
    text-align: center;
}

.recommended-assessments {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1.5rem;
}

.recommended-item {
    background: var(--bg-secondary);
    padding: 1.5rem;
    border-radius: 8px;
    border: 1px solid var(--border-color);
}

.recommended-item h5 {
    margin: 0 0 0.5rem 0;
    color: var(--text-primary);
    font-size: 1.1rem;
}

.recommended-item p {
    margin: 0 0 1rem 0;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

@media (max-width: 768px) {
    .notification {
        top: 10px;
        right: 10px;
        left: 10px;
    }
    
    .recommended-assessments {
        gap: 0.75rem;
    }
    
    .recommended-item {
        padding: 1rem;
    }
}
`;

// 添加样式到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);