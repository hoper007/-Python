## 1. Architecture Design
```mermaid
graph TB
    Frontend["React 前端<br/>页面组件与交互"]
    State["Zustand 状态管理<br/>日志数据与分析结果"]
    Sentiment["情绪分析模块<br/>基于规则/机器学习"]
    Visualization["数据可视化<br/>Recharts 图表库"]
    Utils["工具函数<br/>文本预处理、关键词提取"]

    Frontend --> State
    Frontend --> Visualization
    State --> Sentiment
    Sentiment --> Utils
    State --> Utils
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite
- 状态管理: Zustand
- 样式: Tailwind CSS@3
- 图表: Recharts
- 初始化工具: vite-init
- 后端: 纯前端项目，无独立后端
- 情绪分析: 基于规则的多维度情绪分析（内置中文情绪词典）

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 日志上传与列表页面 |
| /analysis/:id | 情绪分析详情页面 |
| /statistics | 统计概览页面 |

## 4. API Definitions
无需后端 API，所有分析逻辑在前端实现

## 5. Server Architecture Diagram
不适用，纯前端项目

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    LOG ||--o{ SENTIMENT : has
    LOG {
        string id
        string title
        string content
        date date
        string studentName
    }
    SENTIMENT {
        string logId
        number positive
        number negative
        number neutral
        number anxiety
        number excitement
        array keywords
        array segments
    }
```

### 6.2 Data Definition Language
使用 Zustand 本地状态管理，无需数据库
