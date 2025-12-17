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
    
    // 初始化高级知识图谱（在数据定义之后调用）
    setTimeout(() => {
        initializeAdvancedKnowledgeGraph();
    }, 100);
});

// 高级知识图谱数据 - 6级结构
const advancedKnowledgeGraphData = {
    // 第1级 - 核心领域
    level1: [
        {
            id: 'core-1',
            name: '教学设计',
            description: '教师专业发展的核心能力，涵盖课程设计、教学方法、学习评估等关键技能',
            stats: { courses: 1250, students: 45600, rating: 4.8 },
            children: ['skill-1', 'skill-2', 'skill-3', 'skill-4']
        },
        {
            id: 'core-2',
            name: '课堂管理',
            description: '有效的课堂管理策略和技巧，创造积极的学习环境',
            stats: { courses: 980, students: 38200, rating: 4.7 },
            children: ['skill-5', 'skill-6', 'skill-7', 'skill-8']
        },
        {
            id: 'core-3',
            name: '教育技术',
            description: '现代教育技术的应用，包括数字化教学、在线平台、多媒体工具等',
            stats: { courses: 1580, students: 52300, rating: 4.9 },
            children: ['skill-9', 'skill-10', 'skill-11', 'skill-12']
        },
        {
            id: 'core-4',
            name: '学科专业',
            description: '各学科专业知识和教学方法，包括语文、数学、英语、科学等',
            stats: { courses: 2100, students: 68900, rating: 4.6 },
            children: ['skill-13', 'skill-14', 'skill-15', 'skill-16']
        },
        {
            id: 'core-5',
            name: '评价评估',
            description: '科学的教学评价和评估方法，促进学生学习和教学质量提升',
            stats: { courses: 760, students: 28900, rating: 4.5 },
            children: ['skill-17', 'skill-18', 'skill-19', 'skill-20']
        },
        {
            id: 'core-6',
            name: '教师发展',
            description: '教师专业成长和职业发展规划，包括反思、研究、领导力等',
            stats: { courses: 650, students: 23400, rating: 4.7 },
            children: ['skill-21', 'skill-22', 'skill-23', 'skill-24']
        }
    ],

    // 第2级 - 专业技能
    level2: [
        // 教学设计技能
        { id: 'skill-1', name: '课程设计', parent: 'core-1', stats: { courses: 420, students: 15600, rating: 4.8 }, children: ['tool-1', 'tool-2', 'tool-3'] },
        { id: 'skill-2', name: '教学方法', parent: 'core-1', stats: { courses: 380, students: 14200, rating: 4.7 }, children: ['tool-4', 'tool-5', 'tool-6'] },
        { id: 'skill-3', name: '学习评估', parent: 'core-1', stats: { courses: 320, students: 12800, rating: 4.6 }, children: ['tool-7', 'tool-8', 'tool-9'] },
        { id: 'skill-4', name: '差异化教学', parent: 'core-1', stats: { courses: 280, students: 10300, rating: 4.9 }, children: ['tool-10', 'tool-11', 'tool-12'] },
        
        // 课堂管理技能
        { id: 'skill-5', name: '班级管理', parent: 'core-2', stats: { courses: 350, students: 13400, rating: 4.6 }, children: ['tool-13', 'tool-14', 'tool-15'] },
        { id: 'skill-6', name: '学生心理', parent: 'core-2', stats: { courses: 290, students: 11800, rating: 4.8 }, children: ['tool-16', 'tool-17', 'tool-18'] },
        { id: 'skill-7', name: '沟通技巧', parent: 'core-2', stats: { courses: 210, students: 8900, rating: 4.5 }, children: ['tool-19', 'tool-20', 'tool-21'] },
        { id: 'skill-8', name: '冲突解决', parent: 'core-2', stats: { courses: 130, students: 5100, rating: 4.7 }, children: ['tool-22', 'tool-23', 'tool-24'] },
        
        // 教育技术技能
        { id: 'skill-9', name: '数字化教学', parent: 'core-3', stats: { courses: 520, students: 20300, rating: 4.9 }, children: ['tool-25', 'tool-26', 'tool-27'] },
        { id: 'skill-10', name: '在线平台', parent: 'core-3', stats: { courses: 480, students: 18600, rating: 4.8 }, children: ['tool-28', 'tool-29', 'tool-30'] },
        { id: 'skill-11', name: '多媒体应用', parent: 'core-3', stats: { courses: 380, students: 15400, rating: 4.6 }, children: ['tool-31', 'tool-32', 'tool-33'] },
        { id: 'skill-12', name: 'AI教育工具', parent: 'core-3', stats: { courses: 200, students: 8200, rating: 4.9 }, children: ['tool-34', 'tool-35', 'tool-36'] },
        
        // 学科专业技能
        { id: 'skill-13', name: '语文教学', parent: 'core-4', stats: { courses: 580, students: 22400, rating: 4.5 }, children: ['tool-37', 'tool-38', 'tool-39'] },
        { id: 'skill-14', name: '数学教学', parent: 'core-4', stats: { courses: 620, students: 24800, rating: 4.7 }, children: ['tool-40', 'tool-41', 'tool-42'] },
        { id: 'skill-15', name: '英语教学', parent: 'core-4', stats: { courses: 540, students: 21600, rating: 4.6 }, children: ['tool-43', 'tool-44', 'tool-45'] },
        { id: 'skill-16', name: '科学教学', parent: 'core-4', stats: { courses: 360, students: 15100, rating: 4.8 }, children: ['tool-46', 'tool-47', 'tool-48'] },
        
        // 评价评估技能
        { id: 'skill-17', name: '形成性评价', parent: 'core-5', stats: { courses: 280, students: 11200, rating: 4.6 }, children: ['tool-49', 'tool-50', 'tool-51'] },
        { id: 'skill-18', name: '总结性评价', parent: 'core-5', stats: { courses: 240, students: 9600, rating: 4.5 }, children: ['tool-52', 'tool-53', 'tool-54'] },
        { id: 'skill-19', name: '同伴评价', parent: 'core-5', stats: { courses: 150, students: 6100, rating: 4.7 }, children: ['tool-55', 'tool-56', 'tool-57'] },
        { id: 'skill-20', name: '自我评价', parent: 'core-5', stats: { courses: 90, students: 3700, rating: 4.8 }, children: ['tool-58', 'tool-59', 'tool-60'] },
        
        // 教师发展技能
        { id: 'skill-21', name: '教学反思', parent: 'core-6', stats: { courses: 220, students: 8900, rating: 4.7 }, children: ['tool-61', 'tool-62', 'tool-63'] },
        { id: 'skill-22', name: '行动研究', parent: 'core-6', stats: { courses: 180, students: 7200, rating: 4.6 }, children: ['tool-64', 'tool-65', 'tool-66'] },
        { id: 'skill-23', name: '专业学习', parent: 'core-6', stats: { courses: 160, students: 6400, rating: 4.5 }, children: ['tool-67', 'tool-68', 'tool-69'] },
        { id: 'skill-24', name: '领导力培养', parent: 'core-6', stats: { courses: 90, students: 3600, rating: 4.8 }, children: ['tool-70', 'tool-71', 'tool-72'] }
    ],

    // 第3-6级将继续扩展，包含更多具体工具和实践
    level3: [],
    level4: [],
    level5: [],
    level6: []
};

// 初始化高级知识图谱
function initializeAdvancedKnowledgeGraph() {
    const knowledgeGraphTrigger = document.getElementById('knowledgeGraphTrigger');
    const knowledgeGraphModal = document.getElementById('knowledgeGraphModal');
    const closeKnowledgeGraph = document.getElementById('closeKnowledgeGraph');
    const advancedKnowledgeGraph = document.getElementById('advancedKnowledgeGraph');
    const nodeInfoPanel = document.getElementById('nodeInfoPanel');
    const nodeInfoTitle = document.getElementById('nodeInfoTitle');
    const nodeInfoDescription = document.getElementById('nodeInfoDescription');
    const nodeInfoStats = document.getElementById('nodeInfoStats');

    let currentGraph = null;
    let selectedNode = null;
    let expandedNodes = new Set();

    // 打开知识图谱
    knowledgeGraphTrigger.addEventListener('click', function() {
        knowledgeGraphModal.classList.add('active');
        setTimeout(() => {
            renderAdvancedKnowledgeGraph();
        }, 100);
    });

    // 关闭知识图谱
    closeKnowledgeGraph.addEventListener('click', function() {
        knowledgeGraphModal.classList.remove('active');
        if (currentGraph) {
            currentGraph.innerHTML = '';
        }
    });

    // 点击模态框背景关闭
    knowledgeGraphModal.addEventListener('click', function(e) {
        if (e.target === knowledgeGraphModal) {
            knowledgeGraphModal.classList.remove('active');
            if (currentGraph) {
                currentGraph.innerHTML = '';
            }
        }
    });

    // 渲染高级知识图谱
    function renderAdvancedKnowledgeGraph() {
        const graphContainer = document.getElementById('advancedKnowledgeGraph');
        graphContainer.innerHTML = '';
        
        const centerX = graphContainer.offsetWidth / 2;
        const centerY = graphContainer.offsetHeight / 2;
        
        // 渲染第1级节点（核心领域）
        advancedKnowledgeGraphData.level1.forEach((nodeData, index) => {
            const angle = (index * 2 * Math.PI) / advancedKnowledgeGraphData.level1.length;
            const radius = 200;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            createGraphNode(nodeData, x, y, 1, graphContainer);
        });

        // 添加控制按钮事件
        setupGraphControls();
    }

    // 创建图谱节点
    function createGraphNode(nodeData, x, y, level, container) {
        const node = document.createElement('div');
        node.className = `advanced-graph-node level-${level}`;
        node.id = nodeData.id;
        node.textContent = nodeData.name;
        node.style.left = `${x - (level === 1 ? 60 : level === 2 ? 50 : 40)}px`;
        node.style.top = `${y - (level === 1 ? 60 : level === 2 ? 50 : 40)}px`;
        node.style.animationDelay = `${Math.random() * 2}s`;
        
        // 添加点击事件
        node.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // 移除其他节点的活跃状态，但保持当前节点可见
            document.querySelectorAll('.advanced-graph-node').forEach(n => {
                if (n !== this) {
                    n.classList.remove('active');
                }
            });
            
            // 切换当前节点的活跃状态
            this.classList.toggle('active');
            
            // 展开/收起子节点
            if (nodeData.children && nodeData.children.length > 0) {
                if (expandedNodes.has(nodeData.id)) {
                    collapseNode(nodeData.id);
                } else {
                    expandedNodes.add(nodeData.id);
                    expandNode(nodeData, x, y, level + 1, node.parentNode);
                }
            }
            
            // 更新信息面板
            showNodeInfo(nodeData);
            
            // 添加点击动画
            this.style.animation = 'nodeActive 0.6s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
            
            // 创建点击波纹效果
            createRippleEffect(this);
            
            // 播放点击音效（模拟）
            playClickSound();
        });
        
        // 添加悬停事件
        node.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateZ(10px)';
            this.style.filter = 'brightness(1.2)';
            showNodeInfo(nodeData);
            showNodePreview(nodeData, this);
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.filter = '';
            hideNodePreview();
        });
        
        container.appendChild(node);
        
        // 如果节点已展开，显示子节点
        if (expandedNodes.has(nodeData.id) && nodeData.children) {
            expandNode(nodeData, x, y, level + 1, container);
        }
    }

    // 处理节点点击
    function handleNodeClick(nodeData, nodeElement, x, y, level) {
        // 清除其他节点的选中状态，但保持当前节点可见
        document.querySelectorAll('.advanced-graph-node').forEach(n => {
            if (n !== nodeElement) {
                n.classList.remove('active');
            }
        });
        
        // 切换当前节点的选中状态
        nodeElement.classList.toggle('active');
        selectedNode = nodeData;
        
        // 如果节点有子节点，展开或收起
        if (nodeData.children && nodeData.children.length > 0) {
            if (expandedNodes.has(nodeData.id)) {
                // 收起节点
                collapseNode(nodeData.id);
            } else {
                // 展开节点
                expandedNodes.add(nodeData.id);
                expandNode(nodeData, x, y, level + 1, nodeElement.parentNode);
            }
        }
        
        // 添加点击动画
        nodeElement.style.animation = 'nodeActive 0.6s ease-out';
        setTimeout(() => {
            nodeElement.style.animation = '';
        }, 600);
        
        // 创建点击波纹效果
        createRippleEffect(nodeElement);
    }

    // 展开节点
    function expandNode(nodeData, centerX, centerY, childLevel, container) {
        const childCount = nodeData.children.length;
        // 增加基础半径，让子节点更向外侧延伸
        const baseRadius = 180; // 从120增加到180
        const radius = baseRadius + (childLevel * 40); // 每层增加40，从30增加到40
        
        nodeData.children.forEach((childId, index) => {
            const childData = findNodeById(childId);
            if (childData) {
                // 计算角度，让节点分布更均匀
                const angle = (index * 2 * Math.PI) / childCount;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                createGraphNode(childData, x, y, childLevel, container);
                
                // 添加延迟动画效果，让节点依次出现
                setTimeout(() => {
                    const newNode = container.querySelector(`[data-node-id="${childId}"]`);
                    if (newNode) {
                        newNode.style.animationDelay = `${index * 0.1}s`;
                    }
                }, 50);
                
                // 创建连接线
                createConnection(centerX, centerY, x, y, container);
            }
        });
    }

    // 收起节点
    function collapseNode(nodeId) {
        expandedNodes.delete(nodeId);
        renderAdvancedKnowledgeGraph();
    }

    // 创建连接线
    function createConnection(x1, y1, x2, y2, container) {
        // 创建SVG路径替代直线
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.classList.add('graph-connection-svg');
        
        // 计算控制点，创建贝塞尔曲线
        const dx = x2 - x1;
        const dy = y2 - y1;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // 计算曲线的控制点，让连接线有优美的弧度
        const controlPointOffset = distance * 0.3; // 控制点偏移量
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        
        // 计算垂直方向的控制点
        const controlX = midX + (dy / distance) * controlPointOffset;
        const controlY = midY - (dx / distance) * controlPointOffset;
        
        // 创建路径
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const pathData = `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`;
        
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', 'url(#connection-gradient)');
        path.setAttribute('stroke-width', '3');
        path.setAttribute('fill', 'none');
        path.setAttribute('class', 'graph-connection-path');
        
        // 添加延迟显示连接线，让节点先出现
        setTimeout(() => {
            svg.classList.add('visible');
        }, 600);
        
        // 创建渐变定义
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'connection-gradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '0%');
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', '#3b82f6');
        stop1.setAttribute('stop-opacity', '0.8');
        
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '50%');
        stop2.setAttribute('stop-color', '#8b5cf6');
        stop2.setAttribute('stop-opacity', '0.9');
        
        const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop3.setAttribute('offset', '100%');
        stop3.setAttribute('stop-color', '#ec4899');
        stop3.setAttribute('stop-opacity', '0.8');
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        gradient.appendChild(stop3);
        defs.appendChild(gradient);
        
        // 创建动画路径
        const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animate.setAttribute('attributeName', 'stroke-dasharray');
        animate.setAttribute('values', '0 1000;10 1000;0 1000');
        animate.setAttribute('dur', '3s');
        animate.setAttribute('repeatCount', 'indefinite');
        
        path.appendChild(animate);
        
        // 添加粒子流动效果
        const particle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        particle.setAttribute('r', '3');
        particle.setAttribute('fill', '#fbbf24');
        particle.setAttribute('class', 'connection-particle');
        
        const animateMotion = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
        animateMotion.setAttribute('dur', '2s');
        animateMotion.setAttribute('repeatCount', 'indefinite');
        animateMotion.setAttribute('path', pathData);
        
        particle.appendChild(animateMotion);
        svg.appendChild(particle);
        
        svg.appendChild(defs);
        svg.appendChild(path);
        
        // 设置SVG容器样式
        const bounds = container.getBoundingClientRect();
        svg.style.position = 'absolute';
        svg.style.top = '0';
        svg.style.left = '0';
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.style.pointerEvents = 'none';
        svg.style.zIndex = '1';
        svg.style.overflow = 'visible';
        
        // 添加交互效果
        path.addEventListener('mouseenter', function() {
            this.style.strokeWidth = '5';
            this.style.filter = 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.8))';
        });
        
        path.addEventListener('mouseleave', function() {
            this.style.strokeWidth = '3';
            this.style.filter = 'none';
        });
        
        container.appendChild(svg);
    }

    // 查找节点
    function findNodeById(nodeId) {
        // 在第1级查找
        let node = advancedKnowledgeGraphData.level1.find(n => n.id === nodeId);
        if (node) return node;
        
        // 在第2级查找
        node = advancedKnowledgeGraphData.level2.find(n => n.id === nodeId);
        if (node) return node;
        
        return null;
    }

    // 显示节点信息
    function showNodeInfo(nodeData) {
        nodeInfoTitle.textContent = nodeData.name;
        nodeInfoDescription.textContent = nodeData.description || '暂无描述';
        
        if (nodeData.stats) {
            nodeInfoStats.innerHTML = `
                <div class="node-stat">
                    <span>📚 ${nodeData.stats.courses} 门课程</span>
                </div>
                <div class="node-stat">
                    <span>👥 ${nodeData.stats.students} 名学员</span>
                </div>
                <div class="node-stat">
                    <span>⭐ ${nodeData.stats.rating} 评分</span>
                </div>
                <div class="info-stat">
                    <span class="stat-label">层级:</span>
                    <span class="stat-value level-${nodeData.level || 1}">Level ${nodeData.level || 1}</span>
                </div>
                <div class="info-stat">
                    <span class="stat-label">子节点:</span>
                    <span class="stat-value">${nodeData.children?.length || 0}</span>
                </div>
                <div class="info-stat">
                    <span class="stat-label">关联度:</span>
                    <span class="stat-value">${Math.floor(Math.random() * 100)}%</span>
                </div>
            `;
        } else {
            nodeInfoStats.innerHTML = `
                <div class="info-stat">
                    <span class="stat-label">层级:</span>
                    <span class="stat-value level-${nodeData.level || 1}">Level ${nodeData.level || 1}</span>
                </div>
                <div class="info-stat">
                    <span class="stat-label">子节点:</span>
                    <span class="stat-value">${nodeData.children?.length || 0}</span>
                </div>
                <div class="info-stat">
                    <span class="stat-label">关联度:</span>
                    <span class="stat-value">${Math.floor(Math.random() * 100)}%</span>
                </div>
            `;
        }
        
        nodeInfoPanel.classList.add('active');
        
        // 添加面板出现动画
        nodeInfoPanel.style.animation = 'slideInLeft 0.3s ease-out';
        setTimeout(() => {
            nodeInfoPanel.style.animation = '';
        }, 300);
    }
    
    function playClickSound() {
        // 模拟点击音效
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (error) {
            console.log('音效播放失败:', error);
        }
    }
    
    function showNodePreview(nodeData, nodeElement) {
        // 创建节点预览提示
        const preview = document.createElement('div');
        preview.className = 'node-preview';
        preview.innerHTML = `
            <div class="preview-title">${nodeData.name}</div>
            <div class="preview-info">点击查看详细信息</div>
        `;
        
        const rect = nodeElement.getBoundingClientRect();
        preview.style.cssText = `
            position: fixed;
            top: ${rect.top - 60}px;
            left: ${rect.left + rect.width / 2}px;
            transform: translateX(-50%);
            background: rgba(15, 23, 42, 0.95);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            border: 1px solid rgba(59, 130, 246, 0.3);
            font-size: 12px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            backdrop-filter: blur(10px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        `;
        
        document.body.appendChild(preview);
        
        setTimeout(() => {
            preview.style.opacity = '1';
        }, 100);
        
        // 保存引用以便移除
        nodeElement._preview = preview;
    }
    
    function hideNodePreview() {
        const preview = document.querySelector('.node-preview');
        if (preview) {
            preview.style.opacity = '0';
            setTimeout(() => {
                if (preview.parentNode) {
                    preview.parentNode.removeChild(preview);
                }
            }, 300);
        }
    }
    
    // 创建点击波纹效果
    function createRippleEffect(nodeElement) {
        const ripple = document.createElement('div');
        const rect = nodeElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        ripple.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(59, 130, 246, 0.8) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 1000;
            animation: rippleExpand 0.8s ease-out;
        `;
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            document.body.removeChild(ripple);
        }, 800);
    }

    // 设置图谱控制按钮
    function setupGraphControls() {
        const resetGraph = document.getElementById('resetGraph');
        const expandAll = document.getElementById('expandAll');
        const collapseAll = document.getElementById('collapseAll');
        const autoLayout = document.getElementById('autoLayout');

        resetGraph.addEventListener('click', function() {
            expandedNodes.clear();
            renderAdvancedKnowledgeGraph();
            nodeInfoPanel.classList.remove('active');
        });

        expandAll.addEventListener('click', function() {
            advancedKnowledgeGraphData.level1.forEach(node => {
                if (node.children) {
                    expandedNodes.add(node.id);
                }
            });
            renderAdvancedKnowledgeGraph();
        });

        collapseAll.addEventListener('click', function() {
            expandedNodes.clear();
            renderAdvancedKnowledgeGraph();
            nodeInfoPanel.classList.remove('active');
        });

        autoLayout.addEventListener('click', function() {
            // 重新计算布局
            renderAdvancedKnowledgeGraph();
        });
    }
}

// 知识图谱数据 - 中小学教师培训相关知识点
const knowledgeGraphData2 = {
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
    knowledgeGraphData2.coreNodes.forEach((node, index) => {
        const angle = (index * 120) * Math.PI / 180; // 120度间隔
        const radius = 80;
        node.x = centerX + Math.cos(angle) * radius;
        node.y = centerY + Math.sin(angle) * radius;
        createGraphNode(node, graphContainer);
    });
    
    // 设置技能节点位置
    knowledgeGraphData2.skillNodes.forEach((node, index) => {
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
    knowledgeGraphData2.toolNodes.forEach((node, index) => {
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
    knowledgeGraphData2.practiceNodes.forEach((node, index) => {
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
    return [...knowledgeGraphData2.coreNodes, ...knowledgeGraphData2.skillNodes,
        ...knowledgeGraphData2.toolNodes, ...knowledgeGraphData2.practiceNodes]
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
    const children = [...knowledgeGraphData2.skillNodes, ...knowledgeGraphData2.toolNodes, ...knowledgeGraphData2.practiceNodes]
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
    const aiFloatButton = document.getElementById('aiFloatButton');
    const aiChatModal = document.getElementById('aiChatModal');
    const closeAiChat = document.getElementById('closeAiChat');
    const sendAiMessage = document.getElementById('sendAiMessage');
    const aiChatInput = document.getElementById('aiChatInput');
    const aiChatMessages = document.getElementById('aiChatMessages');

    // 打开AI聊天
    aiFloatButton.addEventListener('click', function() {
        aiChatModal.classList.add('active');
        aiChatInput.focus();
    });

    // 关闭AI聊天
    closeAiChat.addEventListener('click', function() {
        aiChatModal.classList.remove('active');
    });

    // 发送消息
    function sendMessage() {
        const message = aiChatInput.value.trim();
        if (message) {
            // 添加用户消息
            const userMessage = document.createElement('div');
            userMessage.className = 'user-message';
            userMessage.innerHTML = `
                <div class="user-message-content">
                    <p>${message}</p>
                    <div class="user-message-time">刚刚</div>
                </div>
            `;
            aiChatMessages.appendChild(userMessage);
            
            // 模拟AI回复
            setTimeout(() => {
                const aiMessage = document.createElement('div');
                aiMessage.className = 'ai-message';
                aiMessage.innerHTML = `
                    <div class="ai-avatar">
                        <img src="images/aitools.svg" alt="AI">
                    </div>
                    <div class="ai-message-content">
                        <p>感谢您的提问！我正在为您分析相关的课程和学习资源...</p>
                        <div class="ai-message-time">刚刚</div>
                    </div>
                `;
                aiChatMessages.appendChild(aiMessage);
                aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
            }, 1000);
            
            aiChatInput.value = '';
            aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
        }
    }

    sendAiMessage.addEventListener('click', sendMessage);
    aiChatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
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