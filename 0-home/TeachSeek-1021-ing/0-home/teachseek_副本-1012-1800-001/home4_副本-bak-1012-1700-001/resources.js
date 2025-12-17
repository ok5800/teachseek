// 资源中心页面JavaScript功能

document.addEventListener('DOMContentLoaded', function() {
    // 资源分类筛选
    const categoryBtns = document.querySelectorAll('.category-btn');
    const resourceCards = document.querySelectorAll('.resource-card');
    const resourceGrid = document.getElementById('resourceGrid');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // 更新按钮状态
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 筛选资源卡片
            filterResources(category);
        });
    });
    
    function filterResources(category) {
        resourceCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.6s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
        
        // 更新统计
        updateResourceStats(category);
    }
    
    function updateResourceStats(category) {
        const visibleCards = Array.from(resourceCards).filter(card => {
            return category === 'all' || card.dataset.category === category;
        });
        
        // 这里可以添加更复杂的统计逻辑
        console.log(`显示 ${visibleCards.length} 个资源`);
    }
    
    // 搜索功能
    const resourceSearch = document.getElementById('resourceSearch');
    if (!resourceSearch) return; // 如果搜索框不存在，跳过搜索功能
    
    let searchTimeout;
    
    resourceSearch.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            searchResources(searchTerm);
        }, 300);
    });
    
    function searchResources(searchTerm) {
        if (!searchTerm) {
            // 如果搜索框为空，显示当前分类的所有资源
            const activeCategory = document.querySelector('.category-btn.active').dataset.category;
            filterResources(activeCategory);
            return;
        }
        
        resourceCards.forEach(card => {
            const title = card.querySelector('.resource-title').textContent.toLowerCase();
            const description = card.querySelector('.resource-description').textContent.toLowerCase();
            const tags = Array.from(card.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
            
            const matchesSearch = title.includes(searchTerm) || 
                                description.includes(searchTerm) || 
                                tags.some(tag => tag.includes(searchTerm));
            
            if (matchesSearch) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.6s ease-out';
                
                // 高亮匹配的文本
                highlightSearchTerm(card, searchTerm);
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    function highlightSearchTerm(card, searchTerm) {
        // 移除之前的高亮
        card.querySelectorAll('.highlight').forEach(el => {
            el.outerHTML = el.textContent;
        });
        
        // 添加新的高亮
        const title = card.querySelector('.resource-title');
        const description = card.querySelector('.resource-description');
        
        [title, description].forEach(element => {
            if (element && element.textContent.toLowerCase().includes(searchTerm)) {
                const regex = new RegExp(`(${searchTerm})`, 'gi');
                element.innerHTML = element.textContent.replace(regex, '<mark class="highlight">$1</mark>');
            }
        });
    }
    
    // AI助手功能
    const aiFloatButton = document.getElementById('aiFloatButton');
    const aiAssistantSectionBtn = document.getElementById('aiAssistantSectionBtn');
    const aiChatModal = document.getElementById('aiChatModal');
    const closeAiChat = document.getElementById('closeAiChat');
    const aiChatInput = document.getElementById('aiChatInput');
    const aiSendBtn = document.getElementById('aiSendBtn');
    const aiChatMessages = document.getElementById('aiChatMessages');
    
    // 创建AI助手悬浮球的粒子效果
    function createParticles() {
        if (!aiFloatButton) return;
        
        const particleCount = 8;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'data-particle';
            particle.style.animationDelay = `${i * 0.2}s`;
            particle.style.top = `${50 + 30 * Math.sin((i / particleCount) * 2 * Math.PI)}%`;
            particle.style.left = `${50 + 30 * Math.cos((i / particleCount) * 2 * Math.PI)}%`;
            aiFloatButton.appendChild(particle);
        }
    }
    
    // 初始化粒子效果
    createParticles();
    
    // 悬浮球按钮点击事件
    if (aiFloatButton) {
        aiFloatButton.addEventListener('click', function() {
            if (aiChatModal) {
                aiChatModal.classList.add('active');
                if (aiChatInput) {
                    aiChatInput.focus();
                }
            }
        });
    }
    
    // 页面内AI助手按钮点击事件
    if (aiAssistantSectionBtn) {
        aiAssistantSectionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (aiChatModal) {
                aiChatModal.classList.add('active');
                if (aiChatInput) {
                    aiChatInput.focus();
                }
            }
        });
    }
    
    if (closeAiChat) {
        closeAiChat.addEventListener('click', function() {
            if (aiChatModal) {
                aiChatModal.classList.remove('active');
            }
        });
    }
    
    if (aiChatModal) {
        aiChatModal.addEventListener('click', function(e) {
            if (e.target === aiChatModal) {
                aiChatModal.classList.remove('active');
            }
        });
    }
    
    // AI对话功能
    function addAIMessage(content, isUser = false) {
        if (!aiChatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = isUser ? 'user-message' : 'ai-message';
        
        if (isUser) {
            messageDiv.innerHTML = `
                <div class="user-avatar">
                    <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='8' r='5' fill='%23007bff'/><path d='M12 14c-6 0-8 4-8 6v2h16v-2c0-2-2-6-8-6z' fill='%23007bff'/></svg>" alt="用户头像">
                </div>
                <div class="user-message-content">
                    <p>${content}</p>
                    <div class="user-message-time">刚刚</div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="ai-avatar">
                    <img src="ai-assistant-icon.svg" alt="AI">
                </div>
                <div class="ai-message-content">
                    <p>${content}</p>
                    <div class="ai-message-time">刚刚</div>
                </div>
            `;
        }
        
        aiChatMessages.appendChild(messageDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }
    
    function generateAIResponse(userMessage) {
        // 模拟AI响应
        const responses = {
            '推荐': '基于您的学习记录，我为您推荐以下资源：\n1. "现代教学设计理论与实践"课程\n2. "AI辅助教学设计工具"\n3. "课堂互动技巧提升训练"\n\n这些资源与您的专业发展方向高度匹配。',
            '计划': '根据您的测评结果，我建议您制定以下学习计划：\n\n📚 第一阶段（1-2周）：基础理论强化\n🎯 第二阶段（3-4周）：实践技能提升\n🚀 第三阶段（5-6周）：创新应用探索\n\n需要我为您详细规划每个阶段的具体内容吗？',
            '分析': '让我为您分析一下最近的教学数据：\n\n📊 课堂互动率：85%（优秀）\n📈 学生参与度：78%（良好）\n🎯 教学目标达成度：92%（优秀）\n\n建议重点关注学生参与度的提升，我可以为您推荐相关的提升策略。',
            '解答': '关于教学问题的解答，我需要了解更多具体信息。\n\n您可以告诉我：\n• 具体的教学场景\n• 遇到的主要问题\n• 期望的解决效果\n\n这样我就能为您提供更精准的建议了。'
        };
        
        // 简单的关键词匹配
        for (let key in responses) {
            if (userMessage.includes(key)) {
                return responses[key];
            }
        }
        
        // 默认响应
        return '感谢您的提问！作为您的AI教育助手，我可以帮助您：\n\n🔍 推荐个性化学习资源\n📋 制定专业发展计划\n📊 分析教学数据\n❓ 解答教学相关问题\n\n请告诉我您具体需要什么帮助？';
    }
    
    function sendAIMessage() {
        if (!aiChatInput) return;
        
        const message = aiChatInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        addAIMessage(message, true);
        aiChatInput.value = '';
        
        // 模拟AI思考时间
        setTimeout(() => {
            const response = generateAIResponse(message);
            addAIMessage(response);
        }, 1000);
    }
    
    if (aiSendBtn) {
        aiSendBtn.addEventListener('click', sendAIMessage);
    }
    
    if (aiChatInput) {
        aiChatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
    
    // 快速操作按钮
    document.querySelectorAll('.quick-action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.dataset.action;
            const messages = {
                'recommend': '请为我推荐一些学习资源',
                'plan': '请帮我制定学习计划',
                'analyze': '请分析我的教学数据',
                'answer': '我有教学问题需要解答'
            };
            
            if (aiChatInput) {
                aiChatInput.value = messages[action];
                sendAIMessage();
            }
        });
    });
    
    // 个性化推荐标签切换
    
    // 个性化推荐标签切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // 更新标签按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 切换面板
            tabPanels.forEach(panel => panel.classList.remove('active'));
            const targetPanel = document.getElementById(`${tabName}-tab`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    
    // 加载更多功能
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    let currentPage = 1;
    const itemsPerPage = 6;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            loadMoreResources();
        });
    }
    
    function loadMoreResources() {
        if (!loadMoreBtn) return;
        
        loadMoreBtn.innerHTML = '<span class="loading"></span> 加载中...';
        loadMoreBtn.disabled = true;
        
        // 模拟加载更多资源
        setTimeout(() => {
            // 这里可以添加实际的资源加载逻辑
            showNotification('已加载更多资源', 'info');
            loadMoreBtn.innerHTML = '<img src="https://unpkg.com/lucide-static@latest/icons/refresh-cw.svg" alt=""> 加载更多资源';
            loadMoreBtn.disabled = false;
        }, 1500);
    }
    
    // 资源卡片交互
    resourceCards.forEach(card => {
        const bookmarkBtn = card.querySelector('.btn-outline');
        const actionBtn = card.querySelector('.btn-primary');
        
        if (bookmarkBtn && bookmarkBtn.textContent.includes('收藏')) {
            bookmarkBtn.addEventListener('click', function() {
                const isBookmarked = this.classList.contains('bookmarked');
                
                if (isBookmarked) {
                    this.classList.remove('bookmarked');
                    this.innerHTML = '<img src="https://unpkg.com/lucide-static@latest/icons/bookmark.svg" alt=""> 收藏';
                    showNotification('已取消收藏', 'info');
                } else {
                    this.classList.add('bookmarked');
                    this.innerHTML = '<img src="https://unpkg.com/lucide-static@latest/icons/check.svg" alt=""> 已收藏';
                    showNotification('收藏成功', 'success');
                }
            });
        }
        
        if (actionBtn) {
            actionBtn.addEventListener('click', function() {
                const action = this.textContent.trim();
                
                if (action.includes('开始学习')) {
                    showNotification('正在跳转到学习页面...', 'info');
                } else if (action.includes('使用工具')) {
                    showNotification('正在打开工具...', 'info');
                } else if (action.includes('立即报名')) {
                    showNotification('正在跳转到报名页面...', 'info');
                } else if (action.includes('开始对话')) {
                    aiChatModal.classList.add('active');
                    aiChatInput.focus();
                } else if (action.includes('下载')) {
                    showNotification('正在准备下载...', 'info');
                } else if (action.includes('访问基地')) {
                    showNotification('正在跳转到基地页面...', 'info');
                }
            });
        }
    });
    
    // 通知系统
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <img src="https://unpkg.com/lucide-static@latest/icons/${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}.svg" alt="">
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <img src="https://unpkg.com/lucide-static@latest/icons/x.svg" alt="">
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // 自动关闭
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
        
        // 手动关闭
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.classList.add('fade-out');
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }
    
    // 添加通知样式
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            padding: 1rem 1.5rem;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 10000;
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 400px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.fade-out {
            opacity: 0;
            transform: translateX(100%);
        }
        
        .notification-success {
            border-left: 4px solid #10b981;
        }
        
        .notification-error {
            border-left: 4px solid #ef4444;
        }
        
        .notification-info {
            border-left: 4px solid #3b82f6;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            flex: 1;
        }
        
        .notification-content img {
            width: 20px;
            height: 20px;
        }
        
        .notification-close {
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 4px;
            transition: background 0.3s ease;
        }
        
        .notification-close:hover {
            background: var(--bg-secondary);
        }
        
        .notification-close img {
            width: 16px;
            height: 16px;
        }
        
        .highlight {
            background: #fef3c7;
            color: #92400e;
            padding: 0.125rem 0.25rem;
            border-radius: 4px;
            font-weight: 600;
        }
        
        .bookmarked {
            background: #10b981 !important;
            color: white !important;
            border-color: #10b981 !important;
        }
        
        .bookmarked:hover {
            background: #059669 !important;
            border-color: #059669 !important;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
    
    // 页面加载完成后的初始化
    setTimeout(() => {
        showNotification('欢迎来到资源中心！AI助手已为您准备好个性化推荐。', 'info');
    }, 1000);
});

// 导出功能供其他页面使用
window.ResourceCenter = {
    showNotification: function(message, type = 'info') {
        // 通知功能可以被其他页面调用
        if (typeof showNotification === 'function') {
            showNotification(message, type);
        }
    },
    
    filterResources: function(category) {
        // 资源筛选功能
        const categoryBtns = document.querySelectorAll('.category-btn');
        const targetBtn = Array.from(categoryBtns).find(btn => btn.dataset.category === category);
        if (targetBtn) {
            targetBtn.click();
        }
    },
    
    searchResources: function(keyword) {
        // 搜索功能
        const searchInput = document.getElementById('resourceSearch');
        if (searchInput) {
            searchInput.value = keyword;
            searchInput.dispatchEvent(new Event('input'));
        }
    }
};