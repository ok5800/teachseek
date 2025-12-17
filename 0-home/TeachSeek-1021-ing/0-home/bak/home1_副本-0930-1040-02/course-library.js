// 课程库页面JavaScript功能

document.addEventListener('DOMContentLoaded', function() {
    // 初始化知识图谱
    initializeKnowledgeGraph();
    
    // 初始化课程数据
    initializeCourseData();
    
    // 初始化筛选功能
    initializeFilters();
    
    // 初始化搜索功能
    initializeSearch();
    
    // 初始化排序功能
    initializeSorting();
    
    // 初始化加载更多功能
    initializeLoadMore();
    
    // 初始化AI助手
    initializeAIAssistant();
});

// 知识图谱数据 - 中小学教师培训相关知识点
const knowledgeGraphData = {
    coreNodes: [
        { id: 'core-1', name: '教学设计', x: 50, y: 50, type: 'core' },
        { id: 'core-2', name: '课堂管理', x: 50, y: 50, type: 'core' },
        { id: 'core-3', name: '教育技术', x: 50, y: 50, type: 'core' }
    ],
    
    skillNodes: [
        { id: 'skill-1', name: '课程设计', x: 0, y: 0, type: 'skill', parent: 'core-1' },
        { id: 'skill-2', name: '教学方法', x: 0, y: 0, type: 'skill', parent: 'core-1' },
        { id: 'skill-3', name: '学习评估', x: 0, y: 0, type: 'skill', parent: 'core-1' },
        { id: 'skill-4', name: '班级管理', x: 0, y: 0, type: 'skill', parent: 'core-2' },
        { id: 'skill-5', name: '学生心理', x: 0, y: 0, type: 'skill', parent: 'core-2' },
        { id: 'skill-6', name: '沟通技巧', x: 0, y: 0, type: 'skill', parent: 'core-2' },
        { id: 'skill-7', name: '数字化教学', x: 0, y: 0, type: 'skill', parent: 'core-3' },
        { id: 'skill-8', name: '在线平台', x: 0, y: 0, type: 'skill', parent: 'core-3' },
        { id: 'skill-9', name: '多媒体应用', x: 0, y: 0, type: 'skill', parent: 'core-3' }
    ],
    
    toolNodes: [
        { id: 'tool-1', name: 'PPT制作', x: 0, y: 0, type: 'tool', parent: 'skill-7' },
        { id: 'tool-2', name: '视频编辑', x: 0, y: 0, type: 'tool', parent: 'skill-7' },
        { id: 'tool-3', name: '在线测验', x: 0, y: 0, type: 'tool', parent: 'skill-8' },
        { id: 'tool-4', name: '学习平台', x: 0, y: 0, type: 'tool', parent: 'skill-8' },
        { id: 'tool-5', name: '思维导图', x: 0, y: 0, type: 'tool', parent: 'skill-9' },
        { id: 'tool-6', name: '互动工具', x: 0, y: 0, type: 'tool', parent: 'skill-9' }
    ],
    
    practiceNodes: [
        { id: 'practice-1', name: '案例分析', x: 0, y: 0, type: 'practice', parent: 'skill-2' },
        { id: 'practice-2', name: '微课制作', x: 0, y: 0, type: 'practice', parent: 'skill-7' },
        { id: 'practice-3', name: '课堂观察', x: 0, y: 0, type: 'practice', parent: 'skill-5' },
        { id: 'practice-4', name: '教学反思', x: 0, y: 0, type: 'practice', parent: 'skill-1' },
        { id: 'practice-5', name: '同伴互助', x: 0, y: 0, type: 'practice', parent: 'skill-6' },
        { id: 'practice-6', name: '行动研究', x: 0, y: 0, type: 'practice', parent: 'skill-1' }
    ]
};

// 课程数据
const courseData = [
    {
        id: 1,
        title: "现代教学设计理论与实践",
        description: "深入探讨现代教学设计的理论基础和实践应用，帮助教师提升课程设计能力，掌握科学的教学设计方法。",
        cover: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=250&fit=crop",
        category: "teaching-design",
        level: "intermediate",
        duration: "medium",
        rating: 4.8,
        students: 2350,
        durationText: "12课时",
        tags: ["教学设计", "理论", "实践", "课程开发"],
        instructor: "李教授",
        price: "免费",
        badge: "热门",
        publishDate: "2024-01-15"
    },
    {
        id: 2,
        title: "AI辅助教学设计工具应用",
        description: "学习如何运用人工智能技术辅助教学设计，提高教学效率和质量，掌握最新的AI教育工具。",
        cover: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop",
        category: "educational-tech",
        level: "beginner",
        duration: "short",
        rating: 4.9,
        students: 1890,
        durationText: "8课时",
        tags: ["AI技术", "教学设计", "工具应用", "数字化"],
        instructor: "王老师",
        price: "¥299",
        badge: "新课",
        publishDate: "2024-03-20"
    },
    {
        id: 3,
        title: "课堂管理艺术与技巧",
        description: "系统学习课堂管理的理论基础和实用技巧，提升教师的课堂控制能力和学生管理水平。",
        cover: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=250&fit=crop",
        category: "classroom-management",
        level: "beginner",
        duration: "medium",
        rating: 4.7,
        students: 3200,
        durationText: "15课时",
        tags: ["课堂管理", "学生管理", "教学技巧", "班级建设"],
        instructor: "张主任",
        price: "免费",
        badge: "推荐",
        publishDate: "2023-12-10"
    },
    {
        id: 4,
        title: "小学数学教学设计与实施",
        description: "针对小学数学学科特点，学习专业的教学设计方法和实施策略，提升数学教学质量。",
        cover: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop",
        category: "subject-professional",
        level: "intermediate",
        duration: "long",
        rating: 4.6,
        students: 1560,
        durationText: "20课时",
        tags: ["小学数学", "学科教学", "教学设计", "数学思维"],
        instructor: "刘特级教师",
        price: "¥499",
        badge: "精品",
        publishDate: "2024-02-05"
    },
    {
        id: 5,
        title: "学生心理健康与教育",
        description: "了解学生心理发展特点，学习心理健康教育的基本理论和实践方法，促进学生全面发展。",
        cover: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=250&fit=crop",
        category: "teacher-development",
        level: "intermediate",
        duration: "medium",
        rating: 4.8,
        students: 2780,
        durationText: "10课时",
        tags: ["心理健康", "学生发展", "教育心理", "德育工作"],
        instructor: "陈心理师",
        price: "¥199",
        badge: "热门",
        publishDate: "2024-01-25"
    },
    {
        id: 6,
        title: "多媒体课件制作技巧",
        description: "学习专业的多媒体课件制作方法，掌握PPT、视频编辑等工具的使用技巧。",
        cover: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
        category: "educational-tech",
        level: "beginner",
        duration: "short",
        rating: 4.5,
        students: 4200,
        durationText: "6课时",
        tags: ["多媒体", "课件制作", "PPT技巧", "教学工具"],
        instructor: "赵老师",
        price: "免费",
        badge: "基础",
        publishDate: "2023-11-30"
    },
    {
        id: 7,
        title: "中学物理实验教学创新",
        description: "探索中学物理实验教学的创新方法，提升实验教学效果和学生学习兴趣。",
        cover: "https://images.unsplash.com/photo-1554475901-4538ddfbacb2?w=400&h=250&fit=crop",
        category: "subject-professional",
        level: "advanced",
        duration: "long",
        rating: 4.9,
        students: 980,
        durationText: "18课时",
        tags: ["中学物理", "实验教学", "创新教学", "科学探究"],
        instructor: "孙实验师",
        price: "¥699",
        badge: "高级",
        publishDate: "2024-03-10"
    },
    {
        id: 8,
        title: "教学评价与反馈技巧",
        description: "学习科学的教学评价方法和有效的反馈技巧，提升教学质量和学生学习效果。",
        cover: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
        category: "assessment-evaluation",
        level: "intermediate",
        duration: "medium",
        rating: 4.7,
        students: 2100,
        durationText: "14课时",
        tags: ["教学评价", "反馈技巧", "质量提升", "学习效果"],
        instructor: "周评估师",
        price: "¥399",
        badge: "实用",
        publishDate: "2024-02-20"
    }
];

// 初始化知识图谱
function initializeKnowledgeGraph() {
    const graphContainer = document.getElementById('knowledgeGraph');
    if (!graphContainer) return;
    
    const containerRect = graphContainer.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // 设置核心节点位置
    knowledgeGraphData.coreNodes.forEach((node, index) => {
        const angle = (index * 120) * Math.PI / 180; // 120度间隔
        const radius = 80;
        node.x = centerX + Math.cos(angle) * radius;
        node.y = centerY + Math.sin(angle) * radius;
        createGraphNode(node, graphContainer);
    });
    
    // 设置技能节点位置
    knowledgeGraphData.skillNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            const angle = (index * 40) * Math.PI / 180;
            const radius = 120;
            node.x = parentNode.x + Math.cos(angle) * radius;
            node.y = parentNode.y + Math.sin(angle) * radius;
            createGraphNode(node, graphContainer);
            createConnection(parentNode, node, graphContainer);
        }
    });
    
    // 设置工具节点位置
    knowledgeGraphData.toolNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            const angle = (index * 60) * Math.PI / 180;
            const radius = 80;
            node.x = parentNode.x + Math.cos(angle) * radius;
            node.y = parentNode.y + Math.sin(angle) * radius;
            createGraphNode(node, graphContainer);
            createConnection(parentNode, node, graphContainer);
        }
    });
    
    // 设置实践节点位置
    knowledgeGraphData.practiceNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            const angle = (index * 90) * Math.PI / 180;
            const radius = 100;
            node.x = parentNode.x + Math.cos(angle) * radius;
            node.y = parentNode.y + Math.sin(angle) * radius;
            createGraphNode(node, graphContainer);
            createConnection(parentNode, node, graphContainer);
        }
    });
    
    // 添加动画效果
    animateGraphNodes();
}

function createGraphNode(nodeData, container) {
    const node = document.createElement('div');
    node.className = `graph-node ${nodeData.type}-node`;
    node.style.left = `${nodeData.x - 60}px`;
    node.style.top = `${nodeData.y - 60}px`;
    node.textContent = nodeData.name;
    node.title = nodeData.name;
    
    // 添加点击事件
    node.addEventListener('click', () => {
        highlightRelatedNodes(nodeData);
        filterCoursesByKnowledgeNode(nodeData);
    });
    
    container.appendChild(node);
}

function createConnection(fromNode, toNode, container) {
    const connection = document.createElement('div');
    connection.className = 'graph-connection';
    
    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    
    connection.style.width = `${length}px`;
    connection.style.left = `${fromNode.x}px`;
    connection.style.top = `${fromNode.y}px`;
    connection.style.transform = `rotate(${angle}deg)`;
    connection.style.transformOrigin = '0 50%';
    
    container.appendChild(connection);
}

function findNodeById(id) {
    return [...knowledgeGraphData.coreNodes, ...knowledgeGraphData.skillNodes, 
            ...knowledgeGraphData.toolNodes, ...knowledgeGraphData.practiceNodes]
           .find(node => node.id === id);
}

function animateGraphNodes() {
    const nodes = document.querySelectorAll('.graph-node');
    nodes.forEach((node, index) => {
        setTimeout(() => {
            node.style.opacity = '0';
            node.style.transform = 'scale(0.5)';
            node.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                node.style.opacity = '1';
                node.style.transform = 'scale(1)';
            }, 100);
        }, index * 100);
    });
}

function highlightRelatedNodes(selectedNode) {
    // 重置所有节点
    document.querySelectorAll('.graph-node').forEach(node => {
        node.style.opacity = '0.3';
        node.style.transform = 'scale(0.9)';
    });
    
    // 高亮选中的节点
    const selectedElement = Array.from(document.querySelectorAll('.graph-node'))
        .find(el => el.textContent === selectedNode.name);
    
    if (selectedElement) {
        selectedElement.style.opacity = '1';
        selectedElement.style.transform = 'scale(1.2)';
        
        // 高亮相关节点
        const relatedNodes = findRelatedNodes(selectedNode);
        relatedNodes.forEach(node => {
            const element = Array.from(document.querySelectorAll('.graph-node'))
                .find(el => el.textContent === node.name);
            if (element) {
                element.style.opacity = '0.8';
                element.style.transform = 'scale(1.1)';
            }
        });
    }
    
    // 3秒后恢复
    setTimeout(() => {
        document.querySelectorAll('.graph-node').forEach(node => {
            node.style.opacity = '1';
            node.style.transform = 'scale(1)';
        });
    }, 3000);
}

function findRelatedNodes(node) {
    const related = [];
    
    // 查找父节点
    if (node.parent) {
        const parent = findNodeById(node.parent);
        if (parent) related.push(parent);
    }
    
    // 查找子节点
    const children = [...knowledgeGraphData.skillNodes, ...knowledgeGraphData.toolNodes, ...knowledgeGraphData.practiceNodes]
        .filter(n => n.parent === node.id);
    related.push(...children);
    
    return related;
}

function filterCoursesByKnowledgeNode(node) {
    const keywords = node.name;
    const courseSearch = document.getElementById('courseSearch');
    if (courseSearch) {
        courseSearch.value = keywords;
        filterCourses(keywords);
    }
}

// 初始化课程数据
function initializeCourseData() {
    displayCourses(courseData);
}

// 显示课程
function displayCourses(courses) {
    const courseGrid = document.getElementById('courseGrid');
    if (!courseGrid) return;
    
    courseGrid.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        courseGrid.appendChild(courseCard);
    });
    
    // 添加动画效果
    animateCourseCards();
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.dataset.category = course.category;
    card.dataset.level = course.level;
    card.dataset.duration = course.duration;
    card.dataset.rating = course.rating;
    card.dataset.students = course.students;
    card.dataset.date = course.publishDate;
    
    card.innerHTML = `
        <div class="course-cover">
            <img src="${course.cover}" alt="${course.title}">
            <div class="course-badge ${course.badge === '新课' ? 'new' : course.badge === '热门' ? 'hot' : ''}">${course.badge}</div>
        </div>
        <div class="course-info">
            <div class="course-header">
                <h3 class="course-title">${course.title}</h3>
                <div class="course-rating">
                    <img src="https://unpkg.com/lucide-static@latest/icons/star.svg" alt="">
                    <span>${course.rating}</span>
                </div>
            </div>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <div class="meta-item">
                    <img src="https://unpkg.com/lucide-static@latest/icons/clock.svg" alt="">
                    <span>${course.durationText}</span>
                </div>
                <div class="meta-item">
                    <img src="https://unpkg.com/lucide-static@latest/icons/user.svg" alt="">
                    <span>${course.students}人学习</span>
                </div>
                <div class="meta-item">
                    <img src="https://unpkg.com/lucide-static@latest/icons/dollar-sign.svg" alt="">
                    <span>${course.price}</span>
                </div>
            </div>
            <div class="course-tags">
                ${course.tags.map(tag => `<span class="course-tag ${Math.random() > 0.5 ? 'primary' : ''}">${tag}</span>`).join('')}
            </div>
            <div class="course-actions">
                <button class="btn btn-primary" onclick="startCourse(${course.id})">
                    <img src="https://unpkg.com/lucide-static@latest/icons/play.svg" alt="">
                    开始学习
                </button>
                <button class="btn btn-outline" onclick="bookmarkCourse(${course.id})">
                    <img src="https://unpkg.com/lucide-static@latest/icons/bookmark.svg" alt="">
                    收藏
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function animateCourseCards() {
    const cards = document.querySelectorAll('.course-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 初始化筛选功能
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filterGroup = this.parentElement;
            const filterType = filterGroup.id.replace('Filters', '');
            
            // 更新按钮状态
            filterGroup.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 应用筛选
            applyFilters();
        });
    });
}

function applyFilters() {
    const activeFilters = {
        category: getActiveFilter('categoryFilters'),
        level: getActiveFilter('levelFilters'),
        duration: getActiveFilter('durationFilters')
    };
    
    let filteredCourses = courseData.filter(course => {
        return (activeFilters.category === 'all' || course.category === activeFilters.category) &&
               (activeFilters.level === 'all' || course.level === activeFilters.level) &&
               (activeFilters.duration === 'all' || course.duration === activeFilters.duration);
    });
    
    // 应用搜索过滤
    const searchTerm = document.getElementById('courseSearch')?.value.toLowerCase().trim();
    if (searchTerm) {
        filteredCourses = filteredCourses.filter(course => {
            return course.title.toLowerCase().includes(searchTerm) ||
                   course.description.toLowerCase().includes(searchTerm) ||
                   course.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        });
    }
    
    displayCourses(filteredCourses);
}

function getActiveFilter(filterGroupId) {
    const activeBtn = document.querySelector(`#${filterGroupId} .filter-btn.active`);
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

// 初始化搜索功能
function initializeSearch() {
    const courseSearch = document.getElementById('courseSearch');
    if (!courseSearch) return;
    
    let searchTimeout;
    courseSearch.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            applyFilters();
        }, 300);
    });
}

function filterCourses(searchTerm) {
    if (!searchTerm) {
        applyFilters();
        return;
    }
    
    const filteredCourses = courseData.filter(course => {
        return course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
               course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
               course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    });
    
    displayCourses(filteredCourses);
}

// 初始化排序功能
function initializeSorting() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        sortCourses(this.value);
    });
}

function sortCourses(sortBy) {
    let sortedCourses = [...courseData];
    
    switch (sortBy) {
        case 'popular':
            sortedCourses.sort((a, b) => b.students - a.students);
            break;
        case 'newest':
            sortedCourses.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
            break;
        case 'rating':
            sortedCourses.sort((a, b) => b.rating - a.rating);
            break;
        case 'duration':
            const durationOrder = { 'short': 1, 'medium': 2, 'long': 3 };
            sortedCourses.sort((a, b) => durationOrder[a.duration] - durationOrder[b.duration]);
            break;
    }
    
    displayCourses(sortedCourses);
}

// 初始化加载更多功能
function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    let currentPage = 1;
    const coursesPerPage = 6;
    
    loadMoreBtn.addEventListener('click', function() {
        currentPage++;
        loadMoreCourses(currentPage, coursesPerPage);
    });
}

function loadMoreCourses(page, perPage) {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const moreCourses = courseData.slice(startIndex, endIndex);
    
    const courseGrid = document.getElementById('courseGrid');
    moreCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        courseGrid.appendChild(courseCard);
    });
    
    animateCourseCards();
    
    // 如果已经加载完所有课程，隐藏加载更多按钮
    if (endIndex >= courseData.length) {
        document.getElementById('loadMoreBtn').style.display = 'none';
    }
}

// 初始化AI助手
function initializeAIAssistant() {
    // 检查页面是否存在AI助手相关元素，避免报错
    const aiButton = document.getElementById('aiAssistantBtn');
    const aiPanel = document.getElementById('aiAssistantPanel');
    
    if (aiButton && aiPanel) {
        aiButton.addEventListener('click', toggleAIAssistant);
        initializeAIChat();
    }
    console.log('AI助手功能已初始化');
}

// AI助手开关
function toggleAIAssistant() {
    const panel = document.getElementById('aiAssistantPanel');
    if (panel) {
        panel.classList.toggle('active');
    }
}

// 初始化AI聊天
function initializeAIChat() {
    const chatInput = document.getElementById('aiChatInput');
    const chatSend = document.getElementById('aiChatSend');
    
    if (chatInput && chatSend) {
        chatSend.addEventListener('click', sendAIMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
}

// 发送AI消息
function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const messages = document.getElementById('aiChatMessages');
    
    if (!input || !messages || !input.value.trim()) return;
    
    const userMessage = input.value.trim();
    
    // 添加用户消息
    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'ai-message user-message';
    userMsgDiv.innerHTML = `<div class="message-content">${userMessage}</div>`;
    messages.appendChild(userMsgDiv);
    
    // 清空输入框
    input.value = '';
    
    // 模拟AI回复
    setTimeout(() => {
        const aiReply = generateAIReply(userMessage);
        const aiMsgDiv = document.createElement('div');
        aiMsgDiv.className = 'ai-message ai-reply';
        aiMsgDiv.innerHTML = `<div class="message-content">${aiReply}</div>`;
        messages.appendChild(aiMsgDiv);
        messages.scrollTop = messages.scrollHeight;
    }, 1000);
    
    messages.scrollTop = messages.scrollHeight;
}

// 生成AI回复
function generateAIReply(message) {
    const replies = [
        "这是一个很好的问题！根据您的需求，我推荐您查看相关课程。",
        "我理解您的困惑。建议您先从基础课程开始学习。",
        "根据您的描述，这门课程可能很适合您。",
        "您可以尝试使用我们的筛选功能来找到合适的课程。",
        "如果您需要更具体的建议，请告诉我您的教学背景和目标。"
    ];
    
    return replies[Math.floor(Math.random() * replies.length)];
}

// 课程相关功能
function startCourse(courseId) {
    const course = courseData.find(c => c.id === courseId);
    if (course) {
        alert(`开始学习课程：${course.title}`);
        // 这里可以添加跳转到课程详情页的逻辑
    }
}

function bookmarkCourse(courseId) {
    const course = courseData.find(c => c.id === courseId);
    if (course) {
        alert(`已收藏课程：${course.title}`);
        // 这里可以添加收藏功能的逻辑
    }
}

// 全局函数供HTML调用
window.startCourse = startCourse;
window.bookmarkCourse = bookmarkCourse;

// 新函数：初始化知识图谱模态
function initializeKnowledgeGraphModal() {
    const kgStat = document.getElementById('knowledgeGraphStat');
    const kgModal = document.getElementById('knowledgeGraphModal');
    const closeBtn = document.getElementById('closeKgModal');
    
    if (kgStat && kgModal && closeBtn) {
        kgStat.addEventListener('click', () => {
            kgModal.classList.add('active');
            renderKnowledgeGraph();
        });
        
        closeBtn.addEventListener('click', () => {
            kgModal.classList.remove('active');
            document.getElementById('graphContainer').innerHTML = '';
        });
        
        // 点击模态外部关闭
        kgModal.addEventListener('click', (e) => {
            if (e.target === kgModal) {
                kgModal.classList.remove('active');
                document.getElementById('graphContainer').innerHTML = '';
            }
        });
    }
}

// 模拟6级知识图谱数据
const knowledgeTreeData = {
    name: "中小学教师专业发展",
    children: [
        {
            name: "教师培训",
            children: [
                {
                    name: "基础培训",
                    children: [
                        { name: "教育理论", children: [
                            { name: "学习理论", children: [
                                { name: "行为主义", children: [{ name: "斯金纳理论" }] },
                                { name: "认知主义" }
                            ] }
                        ] }
                    ]
                },
                {
                    name: "高级培训",
                    children: [
                        { name: "领导力发展", children: [
                            { name: "团队管理", children: [
                                { name: "冲突解决", children: [
                                    { name: "谈判技巧", children: [{ name: "Win-Win策略" }] }
                                ] }
                            ] }
                        ] }
                    ]
                }
            ]
        },
        {
            name: "学习与发展",
            children: [
                {
                    name: "持续学习",
                    children: [
                        { name: "在线课程", children: [
                            { name: "MOOC平台", children: [
                                { name: "Coursera", children: [{ name: "专项课程" }] }
                            ] }
                        ] }
                    ]
                },
                {
                    name: "自我评估",
                    children: [
                        { name: "反思实践", children: [
                            { name: "教学日志", children: [
                                { name: "每日记录", children: [{ name: "分析模板" }] }
                            ] }
                        ] }
                    ]
                }
            ]
        },
        {
            name: "人工智能在教育",
            children: [
                {
                    name: "AI工具",
                    children: [
                        { name: "智能助手", children: [
                            { name: "ChatGPT应用", children: [
                                { name: "课件生成", children: [{ name: "自动化设计" }] }
                            ] }
                        ] }
                    ]
                },
                {
                    name: "AI伦理",
                    children: [
                        { name: "数据隐私", children: [
                            { name: "GDPR合规", children: [
                                { name: "教育数据保护", children: [{ name: "学生信息安全" }] }
                            ] }
                        ] }
                    ]
                }
            ]
        },
        {
            name: "学科相关",
            children: [
                {
                    name: "数学教育",
                    children: [
                        { name: "高等数学", children: [
                            { name: "微积分", children: [
                                { name: "极限理论", children: [{ name: "导数应用" }] }
                            ] }
                        ] }
                    ]
                },
                {
                    name: "语言教育",
                    children: [
                        { name: "阅读教学", children: [
                            { name: "文学分析", children: [
                                { name: "叙事结构", children: [{ name: "情节发展" }] }
                            ] }
                        ] }
                    ]
                }
            ]
        }
    ]
};

// 渲染D3知识图谱
function renderKnowledgeGraph() {
    const container = d3.select('#graphContainer');
    container.html(''); // 清空
    
    const width = container.node().getBoundingClientRect().width;
    const height = 600;
    
    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);
    
    const g = svg.append('g')
        .attr('transform', 'translate(100,0)');
    
    const tree = d3.tree()
        .size([height - 100, width - 200]);
    
    const root = d3.hierarchy(knowledgeTreeData, d => d.children);
    root.x0 = height / 2;
    root.y0 = 0;
    
    // 初始折叠所有节点到第1级
    root.children.forEach(collapse);
    
    update(root);
    
    function collapse(d) {
        if (d.children) {
            d._children = d.children;
            d._children.forEach(collapse);
            d.children = null;
        }
    }
    
    function update(source) {
        const treeData = tree(root);
        const nodes = treeData.descendants();
        const links = treeData.descendants().slice(1);
        
        nodes.forEach(d => { d.y = d.depth * 180; });
        
        // 节点
        const node = g.selectAll('g.node')
            .data(nodes, d => d.id || (d.id = ++i));
        
        const nodeEnter = node.enter().append('g')
            .attr('class', 'node')
            .attr('transform', d => `translate(${source.y0},${source.x0})`)
            .on('click', click);
        
        nodeEnter.append('circle')
            .attr('r', 1e-6)
            .style('fill', d => d._children ? '#3b82f6' : '#8b5cf6')
            .style('stroke', '#fff')
            .style('stroke-width', '2px');
        
        nodeEnter.append('text')
            .attr('dy', '.35em')
            .attr('x', d => d.children || d._children ? -13 : 13)
            .attr('text-anchor', d => d.children || d._children ? 'end' : 'start')
            .text(d => d.data.name)
            .style('fill-opacity', 1e-6);
        
        const nodeUpdate = nodeEnter.merge(node);
        
        nodeUpdate.transition()
            .duration(600)
            .attr('transform', d => `translate(${d.y},${d.x})`);
        
        nodeUpdate.select('circle')
            .attr('r', 10)
            .style('fill', d => d._children ? '#3b82f6' : '#8b5cf6');
        
        nodeUpdate.select('text')
            .style('fill-opacity', 1);
        
        const nodeExit = node.exit().transition()
            .duration(600)
            .attr('transform', d => `translate(${source.y},${source.x})`)
            .remove();
        
        nodeExit.select('circle')
            .attr('r', 1e-6);
        
        nodeExit.select('text')
            .style('fill-opacity', 1e-6);
        
        // 链接
        const link = g.selectAll('path.link')
            .data(links, d => d.id);
        
        const linkEnter = link.enter().insert('path', 'g')
            .attr('class', 'link')
            .attr('d', d => {
                const o = {x: source.x0, y: source.y0};
                return diagonal(o, o);
            });
        
        const linkUpdate = linkEnter.merge(link);
        
        linkUpdate.transition()
            .duration(600)
            .attr('d', d => diagonal(d, d.parent));
        
        link.exit().transition()
            .duration(600)
            .attr('d', d => {
                const o = {x: source.x, y: source.y};
                return diagonal(o, o);
            })
            .remove();
        
        nodes.forEach(d => {
            d.x0 = d.x;
            d.y0 = d.y;
        });
        
        function diagonal(s, d) {
            return `M ${s.y} ${s.x}
                    C ${(s.y + d.y) / 2} ${s.x},
                      ${(s.y + d.y) / 2} ${d.x},
                      ${d.y} ${d.x}`;
        }
        
        function click(event, d) {
            if (d.children) {
                d._children = d.children;
                d.children = null;
            } else {
                d.children = d._children;
                d._children = null;
            }
            update(d);
        }
    }
    
    let i = 0;
}