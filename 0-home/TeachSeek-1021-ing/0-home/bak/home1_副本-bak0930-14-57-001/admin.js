/* 管理后台JavaScript功能 */

document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initSidebar();
    initUserManagement();
    initRolePermissions();
    initAssessmentManagement();
    initResourceManagement();
    initCourseManagement();
    initModelManagement();
    initIndicatorSystem();
    initDataAnalytics();
    initSystemSettings();
    initSystemLogs();
    initBackupRecovery();
    initNotifications();
    initResponsive();
    initDarkMode();
});

// 导航功能
function initNavigation() {
    try {
        // 移动端菜单切换
        const mobileMenuToggle = document.querySelector('.nav-mobile-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileMenuClose = document.querySelector('.mobile-menu-close');
        
        if (mobileMenuToggle && mobileMenu && mobileMenuClose) {
            if (typeof mobileMenuToggle.addEventListener === 'function') {
                mobileMenuToggle.addEventListener('click', () => {
                    mobileMenu.classList.add('active');
                });
            }
            
            if (typeof mobileMenuClose.addEventListener === 'function') {
                mobileMenuClose.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                });
            }
        }
        
        // 用户下拉菜单
        const userDropdown = document.querySelector('.user-dropdown');
        if (userDropdown) {
            if (typeof userDropdown.addEventListener === 'function') {
                userDropdown.addEventListener('mouseenter', () => {
                    userDropdown.classList.add('active');
                });
                
                userDropdown.addEventListener('mouseleave', () => {
                    userDropdown.classList.remove('active');
                });
            }
            
            // 点击外部关闭下拉菜单
            if (typeof document.addEventListener === 'function') {
                document.addEventListener('click', (e) => {
                    if (!userDropdown.contains(e.target)) {
                        userDropdown.classList.remove('active');
                    }
                });
            }
        }
    } catch (error) {
        console.error('Admin导航初始化错误:', error);
    }
}

// 侧边栏功能
function initSidebar() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.admin-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 移除所有活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // 添加活动状态
            item.classList.add('active');
            const targetSection = document.querySelector('#' + item.getAttribute('data-section'));
            if (targetSection) {
                targetSection.classList.add('active');
                
                // 更新页面标题
                const sectionTitle = item.textContent.trim();
                document.title = `${sectionTitle} - TeachSeek 管理后台`;
            }
        });
    });
    
    // 默认显示用户管理
    const defaultNav = document.querySelector('.nav-item[data-section="users"]');
    if (defaultNav) {
        defaultNav.click();
    }
}

// 用户管理功能
function initUserManagement() {
    const userTable = document.querySelector('#userTableBody');
    const userFilters = document.querySelector('.filters-bar');
    const userPagination = document.querySelector('.pagination');
    
    if (!userTable) return;
    
    // 模拟用户数据
    const users = [
        {
            id: 1,
            name: '张老师',
            email: 'zhang@example.com',
            role: 'teacher',
            status: 'active',
            createdAt: '2024-01-15',
            lastLogin: '2024-03-20'
        },
        {
            id: 2,
            name: '李老师',
            email: 'li@example.com',
            role: 'teacher',
            status: 'active',
            createdAt: '2024-01-20',
            lastLogin: '2024-03-19'
        },
        {
            id: 3,
            name: '王校长',
            email: 'wang@example.com',
            role: 'manager',
            status: 'active',
            createdAt: '2024-01-10',
            lastLogin: '2024-03-20'
        },
        {
            id: 4,
            name: '陈管理员',
            email: 'chen@example.com',
            role: 'admin',
            status: 'active',
            createdAt: '2024-01-01',
            lastLogin: '2024-03-20'
        },
        {
            id: 5,
            name: '刘老师',
            email: 'liu@example.com',
            role: 'teacher',
            status: 'inactive',
            createdAt: '2024-01-25',
            lastLogin: '2024-03-10'
        }
    ];
    
    let filteredUsers = [...users];
    let currentPage = 1;
    const itemsPerPage = 10;
    
    // 渲染用户表格
    function renderUsers(usersToRender) {
        userTable.innerHTML = '';
        usersToRender.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <span class="badge ${getRoleBadgeClass(user.role)}">
                        ${getRoleLabel(user.role)}
                    </span>
                </td>
                <td>
                    <span class="badge ${getStatusBadgeClass(user.status)}">
                        ${getStatusLabel(user.status)}
                    </span>
                </td>
                <td>${user.createdAt}</td>
                <td>${user.lastLogin}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline" onclick="editUser(${user.id})">
                            <img src="https://unpkg.com/lucide-static@latest/icons/edit.svg" alt="编辑">
                            编辑
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="viewUser(${user.id})">
                            <img src="https://unpkg.com/lucide-static@latest/icons/eye.svg" alt="查看">
                            查看
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
                            <img src="https://unpkg.com/lucide-static@latest/icons/trash.svg" alt="删除">
                            删除
                        </button>
                    </div>
                </td>
            `;
            userTable.appendChild(row);
        });
    }
    
    // 渲染分页
    function renderPagination() {
        const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
        const startItem = (currentPage - 1) * itemsPerPage + 1;
        const endItem = Math.min(currentPage * itemsPerPage, filteredUsers.length);
        
        userPagination.innerHTML = `
            <button class="page-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                <img src="https://unpkg.com/lucide-static@latest/icons/chevron-left.svg" alt="上一页">
                上一页
            </button>
            <span class="page-info">第 ${currentPage} 页，共 ${totalPages} 页</span>
            <button class="page-btn" onclick="changePage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}>
                下一页
                <img src="https://unpkg.com/lucide-static@latest/icons/chevron-right.svg" alt="下一页">
            </button>
        `;
    }
    
    // 筛选功能
    if (userFilters) {
        const roleFilter = userFilters.querySelector('#userTypeFilter');
        const statusFilter = userFilters.querySelector('#userStatusFilter');
        const searchInput = userFilters.querySelector('#userSearch');
        const searchBtn = userFilters.querySelector('button[onclick="filterUsers()"]');
        
        function applyFilters() {
            const roleValue = roleFilter.value;
            const statusValue = statusFilter.value;
            const searchValue = searchInput.value.toLowerCase();
            
            filteredUsers = users.filter(user => {
                const roleMatch = !roleValue || user.role === roleValue;
                const statusMatch = !statusValue || user.status === statusValue;
                const searchMatch = !searchValue || 
                    user.name.toLowerCase().includes(searchValue) ||
                    user.email.toLowerCase().includes(searchValue);
                
                return roleMatch && statusMatch && searchMatch;
            });
            
            currentPage = 1;
            renderUsers(filteredUsers.slice(0, itemsPerPage));
            renderPagination();
        }
        
        roleFilter.addEventListener('change', applyFilters);
        statusFilter.addEventListener('change', applyFilters);
        searchBtn.addEventListener('click', applyFilters);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') applyFilters();
        });
    }
    
    // 批量操作功能已移除 - 表格中没有全选复选框
    
    // 初始渲染
    renderUsers(filteredUsers.slice(0, itemsPerPage));
    renderPagination();
}

// 角色权限管理功能
function initRolePermissions() {
    const roleCards = document.querySelectorAll('.role-card');
    
    roleCards.forEach(card => {
        const editBtn = card.querySelector('.btn-outline');
        if (editBtn) {
            editBtn.addEventListener('click', function() {
                const roleName = card.querySelector('h4').textContent;
                showNotification(`正在编辑 ${roleName} 的权限设置...`, 'info');
            });
        }
    });
}

// 测评管理功能
function initAssessmentManagement() {
    const assessmentTypes = document.querySelectorAll('.type-card');
    
    assessmentTypes.forEach(card => {
        const actions = card.querySelectorAll('.btn');
        actions.forEach(btn => {
            btn.addEventListener('click', function() {
                const typeName = card.querySelector('h4').textContent;
                const action = this.textContent.trim();
                showNotification(`${action} ${typeName} 测评类型`, 'info');
            });
        });
    });
}

// 资源管理功能
function initResourceManagement() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        const actions = card.querySelectorAll('.btn');
        actions.forEach(btn => {
            btn.addEventListener('click', function() {
                const categoryName = card.querySelector('h4').textContent;
                const action = this.textContent.trim();
                showNotification(`${action} ${categoryName} 资源分类`, 'info');
            });
        });
    });
}

// 课程管理功能
function initCourseManagement() {
    const courseFilters = document.querySelector('.course-filters');
    const courseGrid = document.querySelector('.course-grid');
    
    if (!courseFilters || !courseGrid) return;
    
    // 筛选功能
    const categoryFilter = courseFilters.querySelector('#course-category');
    const statusFilter = courseFilters.querySelector('#course-status');
    const searchInput = courseFilters.querySelector('#course-search');
    const searchBtn = courseFilters.querySelector('#search-course-btn');
    
    if (!categoryFilter || !statusFilter || !searchInput || !searchBtn) return;
    
    function applyCourseFilters() {
        const categoryValue = categoryFilter.value;
        const statusValue = statusFilter.value;
        const searchValue = searchInput.value.toLowerCase();
        
        const courseCards = courseGrid.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            const title = card.querySelector('h4').textContent.toLowerCase();
            const desc = card.querySelector('.course-desc').textContent.toLowerCase();
            const category = card.dataset.category;
            const status = card.dataset.status;
            
            const categoryMatch = !categoryValue || category === categoryValue;
            const statusMatch = !statusValue || status === statusValue;
            const searchMatch = !searchValue || title.includes(searchValue) || desc.includes(searchValue);
            
            if (categoryMatch && statusMatch && searchMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    categoryFilter.addEventListener('change', applyCourseFilters);
    statusFilter.addEventListener('change', applyCourseFilters);
    searchBtn.addEventListener('click', applyCourseFilters);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyCourseFilters();
    });
}

// 模型管理功能
function initModelManagement() {
    const modelCards = document.querySelectorAll('.model-card');
    
    modelCards.forEach(card => {
        const actions = card.querySelectorAll('.btn');
        actions.forEach(btn => {
            btn.addEventListener('click', function() {
                const modelName = card.querySelector('h4').textContent;
                const action = this.textContent.trim();
                showNotification(`${action} ${modelName} 模型`, 'info');
            });
        });
    });
}

// 指标系统功能
function initIndicatorSystem() {
    const treeNodes = document.querySelectorAll('.tree-node');
    
    treeNodes.forEach(node => {
        const toggle = node.querySelector('.node-toggle');
        if (toggle) {
            toggle.addEventListener('click', function() {
                const children = node.querySelector('.node-children');
                if (children) {
                    const isVisible = children.style.display !== 'none';
                    children.style.display = isVisible ? 'none' : 'block';
                    this.textContent = isVisible ? '+' : '-';
                }
            });
        }
    });
}

// 数据分析功能
function initDataAnalytics() {
    const chartPlaceholders = document.querySelectorAll('.chart-placeholder');
    
    chartPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            showNotification('正在生成数据图表...', 'info');
        });
    });
}

// 系统设置功能
function initSystemSettings() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    if (!tabBtns.length || !tabPanels.length) return;
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 移除所有活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetPanel = document.querySelector(`#${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    
    // 文件上传
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0]?.name || '未选择文件';
            const fileNameDisplay = this.parentElement.querySelector('.file-name');
            if (fileNameDisplay) {
                fileNameDisplay.textContent = fileName;
            }
        });
    });
    
    // 保存设置
    const saveButtons = document.querySelectorAll('.tab-panel .btn-primary');
    saveButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.closest('.tab-panel').querySelector('h4').textContent;
            showNotification(`${tabName} 设置已保存`, 'success');
        });
    });
}

// 系统日志功能
function initSystemLogs() {
    const logFilters = document.querySelector('.log-filters');
    const logTable = document.querySelector('.log-table tbody');
    
    if (!logFilters || !logTable) return;
    
    // 筛选功能
    const levelFilter = logFilters.querySelector('#logLevelFilter');
    const userFilter = logFilters.querySelector('#logTypeFilter');
    const searchInput = logFilters.querySelector('#logDateFilter');
    const searchBtn = logFilters.querySelector('#search-log-btn');
    
    if (!levelFilter || !userFilter || !searchInput || !searchBtn) return;
    
    // 模拟日志数据
    const logs = [
        {
            id: 1,
            timestamp: '2024-03-20 14:30:25',
            level: 'info',
            user: 'admin',
            action: '用户登录',
            details: '管理员用户登录成功'
        },
        {
            id: 2,
            timestamp: '2024-03-20 14:25:15',
            level: 'warning',
            user: 'teacher1',
            action: '密码错误',
            details: '用户登录密码错误'
        },
        {
            id: 3,
            timestamp: '2024-03-20 14:20:10',
            level: 'error',
            user: 'system',
            action: '系统错误',
            details: '数据库连接超时'
        },
        {
            id: 4,
            timestamp: '2024-03-20 14:15:05',
            level: 'info',
            user: 'manager1',
            action: '数据导出',
            details: '导出用户数据报告'
        },
        {
            id: 5,
            timestamp: '2024-03-20 14:10:00',
            level: 'success',
            user: 'admin',
            action: '系统备份',
            details: '系统数据备份完成'
        }
    ];
    
    let filteredLogs = [...logs];
    
    // 渲染日志表格
    function renderLogs(logsToRender) {
        logTable.innerHTML = '';
        logsToRender.forEach(log => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${log.id}</td>
                <td>${log.timestamp}</td>
                <td>
                    <span class="badge ${getLogLevelClass(log.level)}">
                        ${getLogLevelLabel(log.level)}
                    </span>
                </td>
                <td>${log.user}</td>
                <td>${log.action}</td>
                <td>${log.details}</td>
            `;
            logTable.appendChild(row);
        });
    }
    
    function applyLogFilters() {
        const levelValue = levelFilter.value;
        const userValue = userFilter.value;
        const searchValue = searchInput.value.toLowerCase();
        
        filteredLogs = logs.filter(log => {
            const levelMatch = !levelValue || log.level === levelValue;
            const userMatch = !userValue || log.user.includes(userValue);
            const searchMatch = !searchValue || 
                log.action.toLowerCase().includes(searchValue) ||
                log.details.toLowerCase().includes(searchValue);
            
            return levelMatch && userMatch && searchMatch;
        });
        
        renderLogs(filteredLogs);
    }
    
    levelFilter.addEventListener('change', applyLogFilters);
    userFilter.addEventListener('input', applyLogFilters);
    searchBtn.addEventListener('click', applyLogFilters);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyLogFilters();
    });
    
    renderLogs(filteredLogs);
}

// 备份恢复功能
function initBackupRecovery() {
    const backupItems = document.querySelectorAll('.backup-item');
    const scheduleForm = document.querySelector('.schedule-form');
    
    backupItems.forEach(item => {
        const actions = item.querySelectorAll('.btn');
        actions.forEach(btn => {
            btn.addEventListener('click', function() {
                const backupName = item.querySelector('.backup-name').textContent;
                const action = this.textContent.trim();
                showNotification(`${action} ${backupName}`, 'info');
            });
        });
    });
    
    if (scheduleForm) {
        const saveScheduleBtn = scheduleForm.querySelector('.btn-primary');
        if (saveScheduleBtn) {
            saveScheduleBtn.addEventListener('click', function() {
                showNotification('备份计划已保存', 'success');
            });
        }
    }
}

// 通知系统
function initNotifications() {
    // 创建通知容器
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    notificationContainer.innerHTML = `
        <style>
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                max-width: 400px;
            }
            .notification {
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
                padding: 1rem;
                margin-bottom: 1rem;
                display: flex;
                align-items: center;
                gap: 0.75rem;
                animation: slideIn 0.3s ease;
                border-left: 4px solid;
            }
            .notification.success {
                border-left-color: #10b981;
                background-color: rgba(16, 185, 129, 0.05);
            }
            .notification.error {
                border-left-color: #ef4444;
                background-color: rgba(239, 68, 68, 0.05);
            }
            .notification.warning {
                border-left-color: #f59e0b;
                background-color: rgba(245, 158, 11, 0.05);
            }
            .notification.info {
                border-left-color: #06b6d4;
                background-color: rgba(6, 182, 212, 0.05);
            }
            .notification-icon {
                width: 20px;
                height: 20px;
            }
            .notification-content {
                flex: 1;
            }
            .notification-title {
                font-weight: 600;
                margin-bottom: 0.25rem;
            }
            .notification-message {
                font-size: 0.875rem;
                color: #6b7280;
            }
            .notification-close {
                cursor: pointer;
                padding: 0.25rem;
                border-radius: 4px;
                transition: background-color 0.2s;
            }
            .notification-close:hover {
                background-color: rgba(0, 0, 0, 0.1);
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        </style>
    `;
    document.body.appendChild(notificationContainer);
}

// 显示通知
function showNotification(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.notification-container');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'https://unpkg.com/lucide-static@latest/icons/check-circle.svg',
        error: 'https://unpkg.com/lucide-static@latest/icons/alert-circle.svg',
        warning: 'https://unpkg.com/lucide-static@latest/icons/alert-triangle.svg',
        info: 'https://unpkg.com/lucide-static@latest/icons/info.svg'
    };
    
    notification.innerHTML = `
        <img src="${icons[type]}" alt="${type}" class="notification-icon">
        <div class="notification-content">
            <div class="notification-title">${type === 'success' ? '成功' : type === 'error' ? '错误' : type === 'warning' ? '警告' : '提示'}</div>
            <div class="notification-message">${message}</div>
        </div>
        <div class="notification-close" onclick="this.parentElement.remove()">
            <img src="https://unpkg.com/lucide-static@latest/icons/x.svg" alt="关闭">
        </div>
    `;
    
    container.appendChild(notification);
    
    // 自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// 响应式设计
function initResponsive() {
    // 窗口大小改变时重新计算布局
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // 重新计算布局
            adjustLayout();
        }, 250);
    });
    
    function adjustLayout() {
        const width = window.innerWidth;
        const sidebar = document.querySelector('.admin-sidebar');
        const mainContent = document.querySelector('.admin-main');
        
        if (width <= 768) {
            // 移动端布局调整
            if (sidebar && mainContent) {
                sidebar.style.position = 'static';
                sidebar.style.height = 'auto';
                mainContent.style.padding = '1rem';
            }
        } else {
            // 桌面端布局调整
            if (sidebar && mainContent) {
                sidebar.style.position = 'sticky';
                sidebar.style.height = 'calc(100vh - 64px)';
                mainContent.style.padding = '2rem';
            }
        }
    }
    
    // 初始调整
    adjustLayout();
}

// 深色模式支持
function initDarkMode() {
    // 检测系统深色模式偏好
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function updateDarkMode(e) {
        if (e.matches) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }
    
    // 初始检测
    updateDarkMode(prefersDarkScheme);
    
    // 监听变化
    prefersDarkScheme.addEventListener('change', updateDarkMode);
}

// 工具函数
function getRoleBadgeClass(role) {
    switch (role) {
        case 'admin': return 'role-badge admin';
        case 'manager': return 'role-badge manager';
        case 'teacher': return 'role-badge teacher';
        default: return 'role-badge';
    }
}

function getRoleLabel(role) {
    switch (role) {
        case 'admin': return '管理员';
        case 'manager': return '管理者';
        case 'teacher': return '教师';
        default: return role;
    }
}

function getStatusBadgeClass(status) {
    return status === 'active' ? 'badge success' : 'badge warning';
}

function getStatusLabel(status) {
    return status === 'active' ? '活跃' : '未激活';
}

function getLogLevelClass(level) {
    switch (level) {
        case 'error': return 'badge danger';
        case 'warning': return 'badge warning';
        case 'success': return 'badge success';
        default: return 'badge info';
    }
}

function getLogLevelLabel(level) {
    switch (level) {
        case 'error': return '错误';
        case 'warning': return '警告';
        case 'success': return '成功';
        default: return '信息';
    }
}

function changePage(page) {
    currentPage = page;
    renderUsers(filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage));
    renderPagination();
}

function editUser(id) {
    showNotification(`正在编辑用户 ${id}...`, 'info');
}

function viewUser(id) {
    showNotification(`正在查看用户 ${id} 的详细信息...`, 'info');
}

function deleteUser(id) {
    if (confirm('确定要删除这个用户吗？')) {
        showNotification(`用户 ${id} 已删除`, 'success');
    }
}