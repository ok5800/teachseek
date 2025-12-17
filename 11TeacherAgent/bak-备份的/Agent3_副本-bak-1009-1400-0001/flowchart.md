# 名师专家智能体集群系统架构图

## 系统流程图

```mermaid
graph TB
    A[用户访问首页] --> B[智能体筛选]
    B --> C[选择智能体]
    C --> D[进入智能体空间]
    
    D --> E[智能对话]
    D --> F[学习路径]
    D --> G[课程资源]
    D --> H[评价反馈]
    
    E --> I[AI回复生成]
    I --> J[对话记录]
    
    F --> K[学习进度跟踪]
    K --> L[能力评估]
    
    G --> M[课程学习]
    M --> N[学习成果]
    
    H --> O[反馈收集]
    O --> P[智能体优化]
    
    J --> Q[个性化推荐]
    L --> Q
    N --> Q
    P --> Q
    
    Q --> R[持续学习]
    R --> D
```

## 功能模块图

```mermaid
graph LR
    subgraph "前端界面"
        A[首页筛选]
        B[智能体列表]
        C[详情页面]
    end
    
    subgraph "核心功能"
        D[智能对话]
        E[学习路径]
        F[课程资源]
        G[评价反馈]
    end
    
    subgraph "AI能力"
        H[自然语言处理]
        I[个性化推荐]
        J[学习分析]
        K[智能评估]
    end
    
    subgraph "数据层"
        L[用户数据]
        M[学习记录]
        N[评价数据]
        O[知识库]
    end
    
    A --> D
    B --> E
    C --> F
    C --> G
    
    D --> H
    E --> I
    F --> J
    G --> K
    
    H --> L
    I --> M
    J --> N
    K --> O
```

## 用户旅程图

```mermaid
journey
    title 教师使用智能体学习之旅
    
    section 发现阶段
      访问首页: 5: 用户
      浏览智能体: 4: 用户
      筛选条件: 3: 用户
      选择智能体: 5: 用户
    
    section 交互阶段
      开始对话: 5: 用户
      获得指导: 5: 用户
      查看学习路径: 4: 用户
      学习课程: 4: 用户
    
    section 成长阶段
      完成学习: 5: 用户
      获得评价: 4: 用户
      提交反馈: 3: 用户
      持续学习: 5: 用户
```

## 技术架构图

```mermaid
graph TB
    subgraph "表现层"
        A[HTML5/CSS3]
        B[JavaScript]
        C[Bootstrap]
    end
    
    subgraph "交互层"
        D[HTMX]
        E[API接口]
        F[WebSocket]
    end
    
    subgraph "业务层"
        G[智能体管理]
        H[对话引擎]
        I[学习系统]
        J[评价系统]
    end
    
    subgraph "数据层"
        K[用户数据库]
        L[知识库]
        M[学习记录]
        N[评价数据]
    end
    
    subgraph "AI层"
        O[自然语言处理]
        P[机器学习]
        Q[推荐算法]
        R[智能评估]
    end
    
    A --> D
    B --> E
    C --> F
    
    D --> G
    E --> H
    F --> I
    
    G --> K
    H --> L
    I --> M
    J --> N
    
    K --> O
    L --> P
    M --> Q
    N --> R
```
