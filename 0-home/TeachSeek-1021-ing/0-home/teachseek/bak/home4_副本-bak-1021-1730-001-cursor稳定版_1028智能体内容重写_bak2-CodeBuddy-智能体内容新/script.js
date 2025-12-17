// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSubNavigation();
    initializeProjectIntroTabs();
    initializeAnimations();
    initializeScrollEffects();
    initializeUserDropdown();
    handleTopNavVisibility();
    handleMainNavScroll();
    initializeFunctionNavigation();
});

// 主导航功能
function initializeNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const contentSections = document.querySelectorAll('.content-section');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 移除所有活动状态
            navTabs.forEach(t => t.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetSection = document.getElementById(targetTab);
            if (targetSection) {
                targetSection.classList.add('active');
                // 平滑滚动到内容区域
                setTimeout(() => {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);
            }
        });
    });
}

// 子导航功能
function initializeSubNavigation() {
    const subNavTabs = document.querySelectorAll('.sub-nav-tab');
    const subNavTabsModern = document.querySelectorAll('.sub-nav-tab-modern');
    const subNavTabsElegant = document.querySelectorAll('.sub-nav-tab-elegant');
    
    // 原有子导航
    subNavTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetSubTab = this.getAttribute('data-sub-tab');
            const parentSection = this.closest('.content-section');
            
            // 移除同级别所有活动状态
            const siblingTabs = parentSection.querySelectorAll('.sub-nav-tab');
            const siblingContents = parentSection.querySelectorAll('.sub-content');
            
            // 先隐藏所有内容，添加淡出效果
            siblingContents.forEach(content => {
                content.style.opacity = '0';
                content.style.transition = 'opacity 0.3s ease';
            });
            
            siblingTabs.forEach(t => t.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetContent = document.getElementById(targetSubTab);
            if (targetContent) {
                // 延迟显示目标内容，实现淡入效果
                setTimeout(() => {
                    siblingContents.forEach(content => {
                        content.classList.remove('active');
                    });
                    targetContent.classList.add('active');
                    // 触发重排，确保动画效果
                    targetContent.offsetHeight;
                    targetContent.style.opacity = '1';
                }, 150);
            }
        });
    });
    
    // 现代化页签导航
    subNavTabsModern.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetSubTab = this.getAttribute('data-sub-tab');
            const parentSection = this.closest('.content-section');
            
            // 移除同级别所有活动状态
            const siblingTabs = parentSection.querySelectorAll('.sub-nav-tab-modern');
            const siblingContents = parentSection.querySelectorAll('.sub-content');
            
            // 先隐藏所有内容，添加淡出效果
            siblingContents.forEach(content => {
                content.style.opacity = '0';
                content.style.transition = 'opacity 0.3s ease';
            });
            
            siblingTabs.forEach(t => t.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetContent = document.getElementById(targetSubTab);
            if (targetContent) {
                // 延迟显示目标内容，实现淡入效果
                setTimeout(() => {
                    siblingContents.forEach(content => {
                        content.classList.remove('active');
                    });
                    targetContent.classList.add('active');
                    // 触发重排，确保动画效果
                    targetContent.offsetHeight;
                    targetContent.style.opacity = '1';
                }, 150);
            }
        });
    });
    
    // 优雅页签导航
    subNavTabsElegant.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetSubTab = this.getAttribute('data-sub-tab');
            const parentSection = this.closest('.content-section');
            
            // 移除同级别所有活动状态
            const siblingTabs = parentSection.querySelectorAll('.sub-nav-tab-elegant');
            const siblingContents = parentSection.querySelectorAll('.sub-content');
            
            // 先隐藏所有内容，添加淡出效果
            siblingContents.forEach(content => {
                content.style.opacity = '0';
                content.style.transition = 'opacity 0.3s ease';
            });
            
            siblingTabs.forEach(t => t.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetContent = document.getElementById(targetSubTab);
            if (targetContent) {
                // 延迟显示目标内容，实现淡入效果
                setTimeout(() => {
                    siblingContents.forEach(content => {
                        content.classList.remove('active');
                    });
                    targetContent.classList.add('active');
                    // 触发重排，确保动画效果
                    targetContent.offsetHeight;
                    targetContent.style.opacity = '1';
                }, 150);
            }
        });
    });
}

// 项目简介页签切换功能
function initializeProjectIntroTabs() {
    const tabItems = document.querySelectorAll('.tab-item');
    const contentPanels = document.querySelectorAll('.content-panel');
    
    tabItems.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 移除所有活动状态
            tabItems.forEach(t => t.classList.remove('active'));
            contentPanels.forEach(panel => panel.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // 添加淡入动画效果
                targetPanel.style.opacity = '0';
                targetPanel.style.transform = 'translateY(20px)';
                targetPanel.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    targetPanel.style.opacity = '1';
                    targetPanel.style.transform = 'translateY(0)';
                }, 50);
            }
        });
    });
}

// 初始化动画效果
function initializeAnimations() {
    // 为生态系统项目添加悬停效果
    const ecosystemItems = document.querySelectorAll('.ecosystem-item');
    ecosystemItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
    
    // 为特性卡片添加悬停效果
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        });
    });
}

// 滚动效果
function initializeScrollEffects() {
    // 平滑滚动到锚点
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    }

// 顶部导航可见性控制
function handleTopNavVisibility() {
    const topNav = document.querySelector('.top-nav');
    const heroSection = document.querySelector('.hero-section');
    const heroHeight = heroSection.offsetHeight;
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // 当滚动位置超过hero区域高度时，隐藏顶部导航
        if (scrollPosition > heroHeight - 100) {
            topNav.classList.add('scrolled');
        } else {
            topNav.classList.remove('scrolled');
        }
    });
}

// 用户下拉菜单功能
function initializeUserDropdown() {
    const userInfo = document.getElementById('userInfo');
    const userDropdown = document.getElementById('userDropdown');
    const logoutLink = document.getElementById('logoutLink');
    
    // 切换下拉菜单显示/隐藏
    userInfo.addEventListener('click', function(e) {
        e.stopPropagation();
        userDropdown.classList.toggle('show');
        const arrow = this.querySelector('.user-arrow');
        if (userDropdown.classList.contains('show')) {
            arrow.style.transform = 'rotate(180deg)';
        } else {
            arrow.style.transform = 'rotate(0deg)';
        }
    });
    
    // 点击页面其他地方隐藏下拉菜单
    document.addEventListener('click', function() {
        userDropdown.classList.remove('show');
        const arrow = userInfo.querySelector('.user-arrow');
        arrow.style.transform = 'rotate(0deg)';
    });
    
    // 退出登录功能
    logoutLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('确定要退出登录吗？')) {
            // 这里可以添加实际的退出逻辑
            alert('您已退出登录');
            // 模拟跳转到登录页面
            // window.location.href = 'login.html';
        }
    });
}

// 按钮点击事件
document.addEventListener('click', function(e) {
    // 了解方案按钮
    if (e.target.textContent === '了解方案') {
        showModal('方案介绍', `
            <div class="solution-container">
                <div class="solution-header">
                    <h3>数智评价赋能教师精准培训新范式</h3>
                    <p class="solution-subtitle">基于大数据与AI技术的智能化培训体系，为中小学基础教育教师提供全方位的专业发展支持</p>
                </div>
                
                <div class="solution-content">
                    <div class="solution-image">
                        <img src="images/cppall1.png" alt="精准测评、精准培训、动态评价流程图" class="solution-main-image">
                        <div class="image-caption">智能诊断 → 精准培训 → 动态评价 → 持续改进 → 专业成长的闭环流程</div>
                    </div>
                    
                    <div class="solution-description">
                        <div class="description-section">
                            <h4><i class="fas fa-clipboard-check"></i> 智能测评阶段</h4>
                            <p>平台依据标准对教师个体情况进行智能诊断，识别出个性化的专业发展需求，为后续培训提供科学依据。</p>
                        </div>
                        
                        <div class="description-section">
                            <h4><i class="fas fa-graduation-cap"></i> 精准培训阶段</h4>
                            <p>基于诊断结果，为教师匹配并提供多样化的项目类型与学习支持资源，实现个性化专业发展。</p>
                        </div>
                        
                        <div class="description-section">
                            <h4><i class="fas fa-chart-line"></i> 动态评价阶段</h4>
                            <p>评估教师的发展成效，产生的数据汇入数据库，反哺和优化下一轮的测评与培训设计，形成持续改进循环。</p>
                        </div>
                    </div>
                </div>
                
                <div class="solution-features">
                    <h4>核心特色</h4>
                    <div class="features-grid">
                        <div class="feature-item">
                            <i class="fas fa-brain"></i>
                            <span>智能诊断</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-route"></i>
                            <span>个性化路径</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-sync-alt"></i>
                            <span>闭环优化</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-users"></i>
                            <span>全程陪伴</span>
                        </div>
                    </div>
                </div>
                
                <div class="solution-summary">
                    <p><strong>TeachSeek数智化平台</strong>以数据驱动形成闭环，通过精准测评识别教师个性化需求，匹配多样化培训资源，再经动态评价反馈优化，实现教师精准化专业化成长的持续循环。</p>
                </div>
            </div>
        `);
    }
    
    // 联系我们按钮
    if (e.target.textContent === '联系我们') {
        showModal('联系我们', `
            <h3>联系方式</h3>
            <p><strong>电话：</strong>400-812-1228</p>
            <p><strong>邮箱：</strong>info@teacher.com.cn</p>
            <p><strong>工作时间：</strong>周一至周五 9:00-20:00</p>
        `);
    }
    
    // 服务角色按钮
    if (e.target.textContent === '服务角色') {
        showModal('服务角色', `
           
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 20px;">
                <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                    <i class="fas fa-chalkboard-teacher" style="font-size: 2rem; color: #007bff; margin-bottom: 10px;"></i>
                    <h4>教师</h4>
                    <p>专业成长伙伴</p>
                </div>
                <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                    <i class="fas fa-graduation-cap" style="font-size: 2rem; color: #007bff; margin-bottom: 10px;"></i>
                    <h4>学生</h4>
                    <p>个性化发展支持</p>
                </div>
                <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                    <i class="fas fa-school" style="font-size: 2rem; color: #007bff; margin-bottom: 10px;"></i>
                    <h4>学校</h4>
                    <p>数智化管理引擎</p>
                </div>
                <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                    <i class="fas fa-globe" style="font-size: 2rem; color: #007bff; margin-bottom: 10px;"></i>
                    <h4>区域</h4>
                    <p>教育治理新范式</p>
                </div>
            </div>
        `);
    }
});

// 模态框功能
function showModal(title, content) {
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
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
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            padding-top: 20px;
        }
        
        .modal-overlay.show {
            opacity: 1;
        }
        
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 900px;
            width: 95%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            transform: translateY(-20px);
            transition: transform 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }
        
        .modal-overlay.show .modal-content {
            transform: translateY(0);
        }
        
        .modal-header {
            padding: 20px;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h2 {
            margin: 0;
            color: #333;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #999;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background-color 0.3s ease;
        }
        
        .modal-close:hover {
            color: #333;
            background-color: #f0f0f0;
        }
        
        .modal-body {
            padding: 30px;
        }
        
        /* 解决方案弹出层样式 */
        .solution-container {
            font-family: 'Microsoft YaHei', 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
        }
        
        .solution-header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #f0f0f0;
        }
        
        .solution-header h3 {
            color: #2c3e50;
            font-size: 1.8rem;
            margin-bottom: 15px;
            font-weight: 700;
        }
        
        .solution-subtitle {
            color: #666;
            font-size: 1.1rem;
            line-height: 1.6;
            margin: 0;
        }
        
        .solution-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
        }
        
        .solution-image {
            text-align: center;
        }
        
        .solution-main-image {
            width: 100%;
            max-width: 400px;
            height: auto;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }
        
        .solution-main-image:hover {
            transform: scale(1.02);
        }
        
        .image-caption {
            margin-top: 15px;
            color: #666;
            font-size: 0.9rem;
            font-style: italic;
        }
        
        .solution-description {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .description-section {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            border-left: 4px solid #007bff;
        }
        
        .description-section h4 {
            color: #2c3e50;
            font-size: 1.1rem;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .description-section h4 i {
            color: #007bff;
            font-size: 1.2rem;
        }
        
        .description-section p {
            color: #555;
            line-height: 1.6;
            margin: 0;
        }
        
        .solution-features {
            margin-bottom: 30px;
        }
        
        .solution-features h4 {
            color: #2c3e50;
            font-size: 1.3rem;
            margin-bottom: 20px;
            text-align: center;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            justify-items: center;
        }
        
        .feature-item {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 15px;
            border-radius: 10px;
            text-align: center;
            transition: transform 0.3s ease;
            width: 100px;
        }
        
        .feature-item:hover {
            transform: translateY(-5px);
        }
        
        .feature-item i {
            font-size: 1.5rem;
            margin-bottom: 8px;
            display: block;
        }
        
        .feature-item span {
            font-size: 0.9rem;
            font-weight: 600;
        }
        
        .solution-summary {
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            padding: 25px;
            border-radius: 10px;
            text-align: center;
        }
        
        .solution-summary p {
            color: #2c3e50;
            font-size: 1.1rem;
            line-height: 1.6;
            margin: 0;
        }
        
        /* 响应式设计 */
        @media (max-width: 768px) {
            .solution-content {
                grid-template-columns: 1fr;
                gap: 20px;
            }
            
            .features-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .solution-header h3 {
                font-size: 1.5rem;
            }
        }
    `;
    
    // 添加到页面
    document.body.appendChild(modal);
    document.head.appendChild(style);
    
    // 触发显示动画
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // 关闭模态框事件
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', function() {
        closeModal(modal, style);
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modal, style);
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            closeModal(modal, style);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// 关闭模态框函数
function closeModal(modal, style) {
    modal.classList.remove('show');
    setTimeout(() => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    }, 300);
}

// 主导航滚动悬停效果
function handleMainNavScroll() {
    const mainNav = document.querySelector('.main-nav');
    const navTop = mainNav.offsetTop;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop >= navTop) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });
}

// 页面加载动画
window.addEventListener('load', function() {
    // 为页面元素添加加载动画
    const elements = document.querySelectorAll('.content-section, .hero-content, .nav-tabs');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// 响应式导航菜单（移动端）
function createMobileMenu() {
    if (window.innerWidth <= 768) {
        const navTabs = document.querySelector('.nav-tabs');
        if (navTabs && !navTabs.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '<i class="fas fa-bars"></i>';
            toggle.style.cssText = `
                display: block;
                background: #007bff;
                color: white;
                border: none;
                padding: 10px;
                border-radius: 5px;
                cursor: pointer;
                margin: 10px auto;
            `;
            
            navTabs.insertBefore(toggle, navTabs.firstChild);
            
            toggle.addEventListener('click', function() {
                const tabs = navTabs.querySelectorAll('.nav-tab');
                tabs.forEach(tab => {
                    tab.style.display = tab.style.display === 'none' ? 'block' : 'none';
                });
            });
        }
    }
}

// 窗口大小改变时重新初始化
window.addEventListener('resize', function() {
    createMobileMenu();
});

// 初始化移动端菜单
createMobileMenu();

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC键关闭模态框
    if (e.key === 'Escape') {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.querySelector('.modal-close').click();
        }
    }
    
    // Tab键导航
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const focusedElement = document.activeElement;
        const focusedIndex = Array.from(focusableElements).indexOf(focusedElement);
        
        if (e.shiftKey) {
            // Shift + Tab (向后导航)
            if (focusedIndex === 0) {
                e.preventDefault();
                focusableElements[focusableElements.length - 1].focus();
            }
        } else {
            // Tab (向前导航)
            if (focusedIndex === focusableElements.length - 1) {
                e.preventDefault();
                focusableElements[0].focus();
            }
        }
    }
});

// 添加页面可见性API支持
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
    }
});

// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 使用防抖优化滚动事件
const debouncedScrollHandler = debounce(function() {
    // 滚动处理逻辑
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 添加滚动指示器
    if (scrollTop > 100) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// 功能导航切换功能
function initializeFunctionNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const functionContents = document.querySelectorAll('.function-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 移除所有活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            functionContents.forEach(content => content.style.display = 'none');
            
            // 添加活动状态
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.style.display = 'block';
                
                // 添加淡入动画
                targetContent.style.opacity = '0';
                targetContent.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    targetContent.style.transition = 'all 0.3s ease';
                    targetContent.style.opacity = '1';
                    targetContent.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}