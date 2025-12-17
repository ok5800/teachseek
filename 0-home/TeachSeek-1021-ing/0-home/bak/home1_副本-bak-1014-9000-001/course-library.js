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
    
    // 初始化知识图谱模态框
    initializeKnowledgeGraphModal();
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

// 六级知识图谱数据结构
const sixLevelKnowledgeGraphData = {
    // 第1级 - 核心领域
    level1: [
        { id: 'l1-1', name: '专业能力', type: 'core' },
        { id: 'l1-2', name: '专业知识', type: 'core' },
        { id: 'l1-3', name: '专业素养', type: 'core' },
        { id: 'l1-4', name: '自我发展', type: 'core' },
        { id: 'l1-5', name: '专业需求', type: 'core' },
        { id: 'l1-6', name: '专业实践', type: 'core' },
        { id: 'l1-7', name: '专业工具', type: 'core' },
        { id: 'l1-8', name: '专业技能', type: 'core' },
        { id: 'l1-9', name: '数字化技术', type: 'core' },

    ],
    
    // 第2级 - 专业方向
    level2: [
        { id: 'l2-1', name: '教学设计', parent: 'l1-1', type: 'direction' },
        { id: 'l2-2', name: '课堂管理', parent: 'l1-1', type: 'direction' },
        { id: 'l2-3', name: '教师发展', parent: 'l1-1', type: 'direction' },
        { id: 'l2-4', name: '认知科学', parent: 'l1-2', type: 'direction' },
        { id: 'l2-5', name: '机器学习', parent: 'l1-3', type: 'direction' },
        { id: 'l2-6', name: '自然语言处理', parent: 'l1-3', type: 'direction' },
        { id: 'l2-7', name: '数学教育', parent: 'l1-4', type: 'direction' },
        { id: 'l2-8', name: '语文教育', parent: 'l1-4', type: 'direction' }
    ],
    
    // 第3级 - 核心技能
    level3: [
        { id: 'l3-1', name: '课程设计', parent: 'l2-1', type: 'skill' },
        { id: 'l3-2', name: '教学策略', parent: 'l2-1', type: 'skill' },
        { id: 'l3-3', name: '行为管理', parent: 'l2-2', type: 'skill' },
        { id: 'l3-4', name: '情绪引导', parent: 'l2-2', type: 'skill' },
        { id: 'l3-5', name: '职业规划', parent: 'l2-3', type: 'skill' },
        { id: 'l3-6', name: '学习理论', parent: 'l2-4', type: 'skill' },
        { id: 'l3-7', name: '神经网络', parent: 'l2-5', type: 'skill' },
        { id: 'l3-8', name: '智能推荐', parent: 'l2-5', type: 'skill' },
        { id: 'l3-9', name: '文本分析', parent: 'l2-6', type: 'skill' },
        { id: 'l3-10', name: '代数教学', parent: 'l2-7', type: 'skill' },
        { id: 'l3-11', name: '阅读理解', parent: 'l2-8', type: 'skill' }
    ],
    
    // 第4级 - 实践方法
    level4: [
        { id: 'l4-1', name: 'ADDIE模型', parent: 'l3-1', type: 'method' },
        { id: 'l4-2', name: '翻转课堂', parent: 'l3-2', type: 'method' },
        { id: 'l4-3', name: '正面管教', parent: 'l3-3', type: 'method' },
        { id: 'l4-4', name: '积极心理学', parent: 'l3-4', type: 'method' },
        { id: 'l4-5', name: '反思实践', parent: 'l3-5', type: 'method' },
        { id: 'l4-6', name: '建构主义', parent: 'l3-6', type: 'method' },
        { id: 'l4-7', name: '深度学习', parent: 'l3-7', type: 'method' },
        { id: 'l4-8', name: '协同过滤', parent: 'l3-8', type: 'method' },
        { id: 'l4-9', name: '情感分析', parent: 'l3-9', type: 'method' },
        { id: 'l4-10', name: '数形结合', parent: 'l3-10', type: 'method' },
        { id: 'l4-11', name: '批判性阅读', parent: 'l3-11', type: 'method' }
    ],
    
    // 第5级 - 工具应用
    level5: [
        { id: 'l5-1', name: '教学设计软件', parent: 'l4-1', type: 'tool' },
        { id: 'l5-2', name: '互动白板', parent: 'l4-2', type: 'tool' },
        { id: 'l5-3', name: '行为记录系统', parent: 'l4-3', type: 'tool' },
        { id: 'l5-4', name: '情绪识别技术', parent: 'l4-4', type: 'tool' },
        { id: 'l5-5', name: '电子档案袋', parent: 'l4-5', type: 'tool' },
        { id: 'l5-6', name: '虚拟实验室', parent: 'l4-6', type: 'tool' },
        { id: 'l5-7', name: 'TensorFlow', parent: 'l4-7', type: 'tool' },
        { id: 'l5-8', name: '推荐算法库', parent: 'l4-8', type: 'tool' },
        { id: 'l5-9', name: 'NLP工具包', parent: 'l4-9', type: 'tool' },
        { id: 'l5-10', name: '几何画板', parent: 'l4-10', type: 'tool' },
        { id: 'l5-11', name: '在线阅读平台', parent: 'l4-11', type: 'tool' }
    ],
    
    // 第6级 - 具体课程
    level6: [
        { id: 'l6-1', name: '教学设计原理与实践', parent: 'l5-1', type: 'course' },
        { id: 'l6-2', name: '智慧教室技术应用', parent: 'l5-2', type: 'course' },
        { id: 'l6-3', name: '学生行为分析方法', parent: 'l5-3', type: 'course' },
        { id: 'l6-4', name: 'AI情绪识别入门', parent: 'l5-4', type: 'course' },
        { id: 'l6-5', name: '教师专业发展档案', parent: 'l5-5', type: 'course' },
        { id: 'l6-6', name: '虚拟实验教学案例', parent: 'l5-6', type: 'course' },
        { id: 'l6-7', name: '深度学习在教育中的应用', parent: 'l5-7', type: 'course' },
        { id: 'l6-8', name: '个性化推荐系统设计', parent: 'l5-8', type: 'course' },
        { id: 'l6-9', name: '教育文本分析技术', parent: 'l5-9', type: 'course' },
        { id: 'l6-10', name: '数形结合教学策略', parent: 'l5-10', type: 'course' },
        { id: 'l6-11', name: '数字阅读能力培养', parent: 'l5-11', type: 'course' }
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
    
    // 清空容器
    graphContainer.innerHTML = '';
    
    const containerRect = graphContainer.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    
    // 创建一个中心节点作为根节点
    const rootNode = {
        id: 'root',
        name: '教师专业发展',
        x: centerX,
        y: centerY,
        type: 'core'
    };
    
    createGraphNode(rootNode, graphContainer);
    
    // 设置核心节点位置 - 放射状分布，确保均匀分布
    knowledgeGraphData.coreNodes.forEach((node, index) => {
        const totalNodes = knowledgeGraphData.coreNodes.length;
        const angle = (index * (2 * Math.PI / totalNodes)) - Math.PI/2;
        const radius = 100;
        node.x = centerX + Math.cos(angle) * radius;
        node.y = centerY + Math.sin(angle) * radius;
        createGraphNode(node, graphContainer);
        createConnection(rootNode, node, graphContainer);
    });
    
    // 为每个核心节点分组设置子节点
    const coreNodes = knowledgeGraphData.coreNodes;
    
    // 设置技能节点位置 - 按父节点分组排列
    knowledgeGraphData.skillNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            // 计算属于同一父节点的节点数量
            const siblings = knowledgeGraphData.skillNodes.filter(n => n.parent === parentNode.id);
            const siblingIndex = siblings.indexOf(node);
            const totalSiblings = siblings.length;
            
            // 根据父节点位置和索引计算子节点位置
            const angle = Math.PI/4 + (siblingIndex * (Math.PI / (totalSiblings + 1)));
            const radius = 90;
            
            // 根据父节点在圆周上的位置调整子节点分布方向
            const parentAngle = Math.atan2(parentNode.y - centerY, parentNode.x - centerX);
            const finalAngle = parentAngle + angle - Math.PI/2;
            
            node.x = parentNode.x + Math.cos(finalAngle) * radius;
            node.y = parentNode.y + Math.sin(finalAngle) * radius;
            
            createGraphNode(node, graphContainer);
            createConnection(parentNode, node, graphContainer);
        }
    });
    
    // 设置工具节点位置 - 更向外扩散
    knowledgeGraphData.toolNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            // 计算属于同一父节点的节点数量
            const siblings = knowledgeGraphData.toolNodes.filter(n => n.parent === parentNode.id);
            const siblingIndex = siblings.indexOf(node);
            const totalSiblings = siblings.length;
            
            // 根据父节点位置和索引计算子节点位置
            const angle = Math.PI/6 + (siblingIndex * (Math.PI / (totalSiblings + 1)));
            const radius = 80;
            
            // 根据父节点在圆周上的位置调整子节点分布方向
            const parentAngle = Math.atan2(parentNode.y - centerY, parentNode.x - centerX);
            const finalAngle = parentAngle + angle - Math.PI/3;
            
            node.x = parentNode.x + Math.cos(finalAngle) * radius;
            node.y = parentNode.y + Math.sin(finalAngle) * radius;
            
            createGraphNode(node, graphContainer);
            createConnection(parentNode, node, graphContainer);
        }
    });
    
    // 设置实践节点位置
    knowledgeGraphData.practiceNodes.forEach((node, index) => {
        const parentNode = findNodeById(node.parent);
        if (parentNode) {
            // 计算属于同一父节点的节点数量
            const siblings = knowledgeGraphData.practiceNodes.filter(n => n.parent === parentNode.id);
            const siblingIndex = siblings.indexOf(node);
            const totalSiblings = siblings.length;
            
            // 根据父节点位置和索引计算子节点位置
            const angle = Math.PI/3 + (siblingIndex * (Math.PI / (totalSiblings + 1)));
            const radius = 100;
            
            // 根据父节点在圆周上的位置调整子节点分布方向
            const parentAngle = Math.atan2(parentNode.y - centerY, parentNode.x - centerX);
            const finalAngle = parentAngle + angle - Math.PI/4;
            
            node.x = parentNode.x + Math.cos(finalAngle) * radius;
            node.y = parentNode.y + Math.sin(finalAngle) * radius;
            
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
    node.style.top = `${nodeData.y - 30}px`; // 调整垂直居中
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
    
    // 添加连接线动画效果
    connection.style.animation = 'connectionPulse 2s infinite';
    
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
    const knowledgeGraphStat = document.getElementById('knowledgeGraphStat');
    const modal = document.getElementById('knowledgeGraphModal');
    const closeBtn = document.getElementById('closeKgModal');
    
    if (knowledgeGraphStat && modal) {
        // 移除可能存在的重复事件监听器
        knowledgeGraphStat.replaceWith(knowledgeGraphStat.cloneNode(true));
        const newKnowledgeGraphStat = document.getElementById('knowledgeGraphStat');
        
        // 点击统计项打开模态框
        newKnowledgeGraphStat.addEventListener('click', () => {
            modal.classList.add('active');
            // 初始化D3图谱
            renderKnowledgeGraph();
        });
        
        // 点击关闭按钮关闭模态框
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
        
        // 点击模态框外部关闭模态框
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

// 渲染知识图谱
function renderKnowledgeGraph() {
    // 清空容器
    const container = document.getElementById('graphContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    // 设置图谱尺寸
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    // 创建SVG容器
    const svg = d3.select('#graphContainer')
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', [0, 0, width, height])
        .attr('style', 'max-width: 100%; height: auto;');
    
    // 创建渐变背景
    const gradient = svg.append('defs')
        .append('radialGradient')
        .attr('id', 'bg-gradient')
        .attr('cx', '50%')
        .attr('cy', '50%')
        .attr('r', '70%');
    
    gradient.append('stop')
        .attr('offset', '0%')
        .attr('stop-color', '#0f172a');
    
    gradient.append('stop')
        .attr('offset', '100%')
        .attr('stop-color', '#1e293b');
    
    // 添加背景
    svg.append('rect')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('fill', 'url(#bg-gradient)');
    
    // 创建粒子效果
    createParticles(svg, width, height);
    
    // 创建图谱数据
    const graphData = buildGraphData();
    
    // 初始化节点位置
    initializeNodePositions(graphData.nodes, width, height);
    
    // 创建力模拟器
    const simulation = d3.forceSimulation(graphData.nodes)
        .force('link', d3.forceLink(graphData.links).id(d => d.id).distance(100).strength(0.7))
        .force('charge', d3.forceManyBody().strength(-400))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(d => getNodeSize(d) + 10));
    
    // 创建一个用于拖拽画布的容器
    const zoomContainer = svg.append('g');
    
    // 创建链接线
    const link = zoomContainer.append('g')
        .attr('class', 'links')
        .selectAll('line')
        .data(graphData.links)
        .enter()
        .append('line')
        .attr('class', 'link')
        .attr('stroke-width', 2)
        .attr('stroke', 'rgba(148, 163, 184, 0.6)');
    
    // 创建节点组
    const node = svg.append('g')
        .attr('class', 'nodes')
        .selectAll('g')
        .data(graphData.nodes)
        .enter()
        .append('g')
        .attr('class', 'node')
        .call(d3.drag()
            .on('start', (event, d) => {
                if (!event.active) simulation.alphaTarget(0.3).restart();
                d.fx = d.x;
                d.fy = d.y;
                
                // 添加拖拽视觉效果
                d3.select(event.sourceEvent.target.closest('.node')).select('circle')
                    .attr('stroke-width', 3)
                    .attr('filter', 'url(#glow-blue)');
            })
            .on('drag', (event, d) => {
                d.fx = event.x;
                d.fy = event.y;
                
                // 更新连接到该节点的连线位置
                link
                    .attr('x1', l => l.source.x)
                    .attr('y1', l => l.source.y)
                    .attr('x2', l => l.target.x)
                    .attr('y2', l => l.target.y);
            })
            .on('end', (event, d) => {
                if (!event.active) simulation.alphaTarget(0);
                d.fx = null;
                d.fy = null;
                
                // 恢复正常视觉效果
                d3.select(event.sourceEvent.target.closest('.node')).select('circle')
                    .attr('stroke-width', 1.5)
                    .attr('filter', null);
            }));

    // 为节点添加圆形
    node.append('circle')
        .attr('r', d => getNodeSize(d))
        .attr('fill', d => getNodeColor(d))
        .attr('stroke', '#fff')
        .attr('stroke-width', 1.5);
    
    // 为节点添加文字
    node.append('text')
        .text(d => d.name)
        .attr('x', 0)
        .attr('y', d => getNodeSize(d) + 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', d => {
            // 根据节点类型调整字体大小
            if (d.type === 'core') return '12px';
            if (d.type === 'direction') return '11px';
            return '10px';
        })
        .attr('font-family', 'Inter, sans-serif')
        .attr('visibility', 'visible'); // 始终可见

    // 节点点击事件
    node.on('click', (event, d) => {
        // 高亮相关链接
        link.classed('highlight', l => l.source.id === d.id || l.target.id === d.id);
        
        // 展开/折叠子节点
        toggleChildren(d, graphData, node, link, simulation, svg);
        
        // 阻止事件冒泡到画布
        event.stopPropagation();
    });
    
    // 节点悬停效果
    node.on('mouseover', function(event, d) {
        d3.select(this).select('circle')
            .attr('stroke-width', 3)
            .attr('filter', 'url(#glow)');
            
        // 文本效果加强
        d3.select(this).select('text')
            .attr('font-weight', 'bold');
    })
    .on('mouseout', function(event, d) {
        d3.select(this).select('circle')
            .attr('stroke-width', 1.5)
            .attr('filter', null);
            
        // 恢复文本效果
        d3.select(this).select('text')
            .attr('font-weight', 'normal');
    });

    // 添加发光滤镜
    const defs = svg.append('defs');
    
    const glowFilter = defs.append('filter')
        .attr('id', 'glow')
        .attr('x', '-50%')
        .attr('y', '-50%')
        .attr('width', '200%')
        .attr('height', '200%');
    
    glowFilter.append('feGaussianBlur')
        .attr('stdDeviation', '3')
        .attr('result', 'coloredBlur');
    
    const glowMerge = glowFilter.append('feMerge');
    glowMerge.append('feMergeNode')
        .attr('in', 'coloredBlur');
    glowMerge.append('feMergeNode')
        .attr('in', 'SourceGraphic');
    
    const blueGlowFilter = defs.append('filter')
        .attr('id', 'glow-blue')
        .attr('x', '-50%')
        .attr('y', '-50%')
        .attr('width', '200%')
        .attr('height', '200%');
    
    const blueGlow = blueGlowFilter.append('feGaussianBlur')
        .attr('stdDeviation', '4')
        .attr('result', 'coloredBlur');
    
    blueGlowFilter.append('feMerge')
        .append('feMergeNode')
        .attr('in', 'coloredBlur');
    
    // 更新节点位置
    simulation.on('tick', () => {
        link
            .attr('x1', d => d.source.x)
            .attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x)
            .attr('y2', d => d.target.y);
        
        node
            .attr('transform', d => `translate(${d.x},${d.y})`);
    });
    
    // 添加画布拖拽和缩放功能
    const zoom = d3.zoom()
        .scaleExtent([0.1, 8])
        .on('zoom', (event) => {
            zoomContainer.attr('transform', event.transform);
        });
    
    svg.call(zoom);
    
    // 添加画布点击事件（用于取消高亮等）
    svg.on('click', () => {
        link.classed('highlight', false);
    });
    
    // 绑定控制按钮事件
    bindControlButtons(graphData, node, link, simulation, svg);
}

// 绑定控制按钮事件
function bindControlButtons(graphData, node, link, simulation, svg) {
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const resetViewBtn = document.getElementById('resetViewBtn');
    
    // 展开全部（显示所有节点）
    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            // 显示所有节点和链接
            const allData = buildGraphData();
            
            // 更新图谱显示
            updateGraph(allData, node, link, simulation);
        });
    }
    
    // 收起全部（只显示第1级节点）
    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', () => {
            // 只保留第1级节点
            const level1Nodes = [...sixLevelKnowledgeGraphData.level1];
            
            // 收集第1级节点之间的连接线
            const level1Links = [];
            // 遍历所有链接数据，找出源节点和目标节点都在第1级中的链接
            Object.values(sixLevelKnowledgeGraphData).forEach(level => {
                level.forEach(item => {
                    if (item.parent && 
                        level1Nodes.some(node => node.id === item.parent) && 
                        level1Nodes.some(node => node.id === item.id)) {
                        level1Links.push({
                            source: item.parent,
                            target: item.id
                        });
                    }
                });
            });
            
            const level1Data = {
                nodes: level1Nodes,
                links: level1Links
            };
            
            updateGraph(level1Data, node, link, simulation);
        });
    }

    // 重置视图（显示所有节点）
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', () => {
            // 重置为初始状态（显示所有节点）
            const allData = buildGraphData();
            updateGraph(allData, node, link, simulation);
            
            // 重置画布变换
            if (svg) {
                svg.transition()
                    .duration(750)
                    .call(d3.zoom().transform, d3.zoomIdentity);
            }
        });
    }
}

// 更新图谱显示
function updateGraph(graphData, nodeSelection, linkSelection, simulation) {
    // 为新节点设置初始位置
    const container = document.getElementById('graphContainer');
    if (container) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        const newNodes = graphData.nodes.filter(node => !node.hasOwnProperty('x') || !node.hasOwnProperty('y'));
        if (newNodes.length > 0) {
            initializeNodePositions(newNodes, width, height);
        }
    }
    
    // 更新力模拟器
    simulation.nodes(graphData.nodes);
    simulation.force('link', d3.forceLink(graphData.links).id(d => d.id).distance(100).strength(0.7))
             .force('charge', d3.forceManyBody().strength(-400))
             .force('collision', d3.forceCollide().radius(d => getNodeSize(d) + 10));
    
    // 更新节点
    const updatedNodes = nodeSelection.selectAll('.node')
        .data(graphData.nodes, d => d.id);
    
    // 添加新节点
    const newNodes = updatedNodes.enter()
        .append('g')
        .attr('class', 'node')
        .call(d3.drag()
            .on('start', (event, d) => {
                if (!event.active) simulation.alphaTarget(0.3).restart();
                d.fx = d.x;
                d.fy = d.y;
                
                // 添加拖拽视觉效果
                d3.select(event.sourceEvent.target.closest('.node')).select('circle')
                    .attr('stroke-width', 3)
                    .attr('filter', 'url(#glow-blue)');
            })
            .on('drag', (event, d) => {
                d.fx = event.x;
                d.fy = event.y;
                
                // 更新连接到该节点的连线位置
                linkSelection
                    .attr('x1', l => l.source.x)
                    .attr('y1', l => l.source.y)
                    .attr('x2', l => l.target.x)
                    .attr('y2', l => l.target.y);
            })
            .on('end', (event, d) => {
                if (!event.active) simulation.alphaTarget(0);
                d.fx = null;
                d.fy = null;
                
                // 恢复正常视觉效果
                d3.select(event.sourceEvent.target.closest('.node')).select('circle')
                    .attr('stroke-width', 1.5)
                    .attr('filter', null);
            }));

    newNodes.append('circle')
        .attr('r', d => getNodeSize(d))
        .attr('fill', d => getNodeColor(d))
        .attr('stroke', '#fff')
        .attr('stroke-width', 1.5);
    
    newNodes.append('text')
        .text(d => d.name)
        .attr('x', 0)
        .attr('y', d => getNodeSize(d) + 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', d => {
            // 根据节点类型调整字体大小
            if (d.type === 'core') return '12px';
            if (d.type === 'direction') return '11px';
            return '10px';
        })
        .attr('font-family', 'Inter, sans-serif')
        .attr('visibility', 'visible'); // 始终可见
    
    // 添加节点事件
    newNodes.on('click', (event, d) => {
        toggleChildren(d, graphData, nodeSelection, linkSelection, simulation);
    });
    
    newNodes.on('mouseover', function(event, d) {
        d3.select(this).select('circle')
            .attr('stroke-width', 3)
            .attr('filter', 'url(#glow)');
            
        // 文本效果加强
        d3.select(this).select('text')
            .attr('font-weight', 'bold');
    })
    .on('mouseout', function(event, d) {
        d3.select(this).select('circle')
            .attr('stroke-width', 1.5)
            .attr('filter', null);
            
        // 恢复文本效果
        d3.select(this).select('text')
            .attr('font-weight', 'normal');
    });
    
    // 移除不需要的节点
    updatedNodes.exit().remove();
    
    // 更新链接线
    const updatedLinks = linkSelection.selectAll('.link')
        .data(graphData.links, d => `${d.source.id}-${d.target.id}`);
    
    // 添加新链接
    const newLinks = updatedLinks.enter()
        .append('line')
        .attr('class', 'link')
        .attr('stroke-width', 2)
        .attr('stroke', 'rgba(148, 163, 184, 0.6)');
    
    // 移除不需要的链接
    updatedLinks.exit().remove();
    
    // 重启力模拟器
    simulation.alpha(1).restart();
    
    // 重新绑定tick事件以确保连线正确更新
    simulation.on('tick', () => {
        linkSelection
            .attr('x1', d => d.source.x)
            .attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x)
            .attr('y2', d => d.target.y);
        
        nodeSelection.selectAll('.node')
            .attr('transform', d => `translate(${d.x},${d.y})`);
    });
}

// 切换子节点显示/隐藏
function toggleChildren(node, graphData, nodeGroup, linkGroup, simulation, zoomContainer) {
    // 检查是否已经展开子节点
    const isExpanded = graphData.nodes.some(n => n.parent === node.id);
    
    if (isExpanded) {
        // 收起子节点
        collapseChildren(node, graphData);
    } else {
        // 展开子节点
        expandChildren(node, graphData);
    }
    
    // 更新图谱显示
    updateGraph(graphData, nodeGroup, linkGroup, simulation);
}

// 展开子节点
function expandChildren(parentNode, graphData) {
    // 查找当前节点的直接子节点
    Object.values(sixLevelKnowledgeGraphData).forEach(level => {
        level.forEach(item => {
            if (item.parent === parentNode.id) {
                // 检查节点是否已存在
                const exists = graphData.nodes.some(n => n.id === item.id);
                if (!exists) {
                    graphData.nodes.push({...item});
                    graphData.links.push({
                        source: parentNode.id,
                        target: item.id
                    });
                }
            }
        });
    });
}

// 收起子节点
function collapseChildren(parentNode, graphData) {
    // 获取所有需要移除的节点ID（包括子孙节点）
    const nodesToRemove = [];
    
    function collectDescendants(parentId) {
        sixLevelKnowledgeGraphData.level2.forEach(item => {
            if (item.parent === parentId) {
                nodesToRemove.push(item.id);
                collectDescendants(item.id);
            }
        });
        sixLevelKnowledgeGraphData.level3.forEach(item => {
            if (item.parent === parentId) {
                nodesToRemove.push(item.id);
                collectDescendants(item.id);
            }
        });
        sixLevelKnowledgeGraphData.level4.forEach(item => {
            if (item.parent === parentId) {
                nodesToRemove.push(item.id);
                collectDescendants(item.id);
            }
        });
        sixLevelKnowledgeGraphData.level5.forEach(item => {
            if (item.parent === parentId) {
                nodesToRemove.push(item.id);
                collectDescendants(item.id);
            }
        });
        sixLevelKnowledgeGraphData.level6.forEach(item => {
            if (item.parent === parentId) {
                nodesToRemove.push(item.id);
                collectDescendants(item.id);
            }
        });
    }
    
    collectDescendants(parentNode.id);
    
    // 移除节点和相关链接
    graphData.nodes = graphData.nodes.filter(n => !nodesToRemove.includes(n.id));
    graphData.links = graphData.links.filter(l => 
        !nodesToRemove.includes(l.source.id) && 
        !nodesToRemove.includes(l.target.id)
    );
}

// 删除重复的updateConnectedLinks函数

// 更新子节点位置
function updateChildNodes(parentNode, newX, newY, graphData) {
    // 计算父节点的位移
    if (parentNode.dragStartX !== undefined && parentNode.dragStartY !== undefined) {
        const dx = newX - parentNode.dragStartX;
        const dy = newY - parentNode.dragStartY;
        
        // 找到所有直接子节点
        const childNodes = graphData.nodes.filter(node => node.parent === parentNode.id);
        
        // 更新子节点位置（简单的跟随效果）
        childNodes.forEach(child => {
            // 更新子节点位置为原始位置加上部分位移
            const followFactor = 0.5; // 跟随系数
            if (child.originalX === undefined) {
                child.originalX = child.x;
                child.originalY = child.y;
            }
            child.fx = child.originalX + dx * followFactor;
            child.fy = child.originalY + dy * followFactor;
            
            // 更新连接到子节点的连线
            // 注意：这里需要在updateGraph中处理，因为zoomContainer可能变化
        });
    }
}

// 构建图谱数据
function buildGraphData() {
    // 默认显示所有节点，创建完整的6级网状结构
    const nodes = [];
    const links = [];
    
    // 添加所有节点
    Object.values(sixLevelKnowledgeGraphData).forEach(level => {
        level.forEach(item => {
            nodes.push({...item});
        });
    });
    
    // 添加所有链接
    Object.values(sixLevelKnowledgeGraphData).forEach(level => {
        level.forEach(item => {
            if (item.parent) {
                links.push({
                    source: item.parent,
                    target: item.id
                });
            }
        });
    });
    
    return { nodes, links };
}

// 获取节点大小
function getNodeSize(node) {
    const sizes = {
        'core': 25,
        'direction': 22,
        'skill': 20,
        'method': 18,
        'tool': 16,
        'course': 14
    };
    return sizes[node.type] || 15;
}

// 获取节点颜色
function getNodeColor(node) {
    const colors = {
        'core': '#3b82f6',
        'direction': '#8b5cf6',
        'skill': '#ec4899',
        'method': '#f59e0b',
        'tool': '#10b981',
        'course': '#6366f1'
    };
    return colors[node.type] || '#94a3b8';
}

// 创建粒子效果
function createParticles(svg, width, height) {
    // 创建一些装饰性粒子
    for (let i = 0; i < 50; i++) {
        const particle = svg.append('circle')
            .attr('class', 'particle')
            .attr('cx', Math.random() * width)
            .attr('cy', Math.random() * height)
            .attr('r', Math.random() * 2)
            .attr('fill', 'rgba(56, 189, 248, 0.5)');
        
        // 添加动画
        particle.transition()
            .duration(3000 + Math.random() * 5000)
            .attr('cy', Math.random() * height)
            .attr('cx', Math.random() * width)
            .on('end', function repeat() {
                d3.select(this)
                    .attr('cx', Math.random() * width)
                    .attr('cy', Math.random() * height)
                    .transition()
                    .duration(3000 + Math.random() * 5000)
                    .attr('cy', Math.random() * height)
                    .attr('cx', Math.random() * width)
                    .on('end', repeat);
            });
    }
}

// 初始化节点位置（散点状分布）
function initializeNodePositions(nodes, width, height) {
    // 根据节点类型分组
    const coreNodes = nodes.filter(n => n.type === 'core');
    const directionNodes = nodes.filter(n => n.type === 'direction');
    const skillNodes = nodes.filter(n => n.type === 'skill');
    const methodNodes = nodes.filter(n => n.type === 'method');
    const toolNodes = nodes.filter(n => n.type === 'tool');
    const courseNodes = nodes.filter(n => n.type === 'course');
    
    // 为中心节点（core）设置位置
    const centerX = width / 2;
    const centerY = height / 2;
    const coreRadius = Math.min(width, height) * 0.15;
    
    coreNodes.forEach((node, i) => {
        const angle = (i * 2 * Math.PI / coreNodes.length) - Math.PI / 2;
        node.x = centerX + coreRadius * Math.cos(angle);
        node.y = centerY + coreRadius * Math.sin(angle);
    });
    
    // 为其他节点设置散点位置
    const layers = [
        { nodes: directionNodes, radiusFactor: 0.3 },
        { nodes: skillNodes, radiusFactor: 0.5 },
        { nodes: methodNodes, radiusFactor: 0.7 },
        { nodes: toolNodes, radiusFactor: 0.85 },
        { nodes: courseNodes, radiusFactor: 0.95 }
    ];
    
    layers.forEach(layer => {
        const layerRadius = Math.min(width, height) * layer.radiusFactor;
        layer.nodes.forEach(node => {
            // 使用随机角度和半径创建散点分布
            const angle = Math.random() * 2 * Math.PI;
            const radius = Math.random() * layerRadius;
            node.x = centerX + radius * Math.cos(angle);
            node.y = centerY + radius * Math.sin(angle);
        });
    });
}
