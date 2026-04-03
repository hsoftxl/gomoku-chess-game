# 🎮 五子棋游戏 (Gomoku)

一个使用 HTML5 Canvas 开发的现代五子棋游戏，具有精美的界面和完整的游戏功能。

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?style=flat&logo=github)](https://github.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

## ✨ 游戏特点

- 🎮 **完整的五子棋规则** - 15×15 标准棋盘，黑棋先行
- 🎨 **精美界面** - 现代化深色主题设计，响应式布局
- 🔊 **音效系统** - 落子、获胜、悔棋等音效（Web Audio API）
- 🤖 **简单AI** - 白棋有基本的AI逻辑，提供挑战性
- 📱 **响应式设计** - 完美支持桌面和移动设备
- ⌨️ **键盘快捷键** - 快速操作游戏，提升体验
- 📊 **游戏统计** - 实时显示回合数、用时、落子记录
- 💡 **提示系统** - 智能显示可能的落子位置
- 🎯 **获胜高亮** - 获胜时自动高亮显示五子连线

## 🎲 游戏规则

1. **黑棋先行**，双方轮流在棋盘交叉点落子
2. 先在**横、竖、斜**任意方向连成**五子**者获胜
3. 棋盘大小为**15×15**标准格
4. 如果棋盘填满仍未分出胜负，则为**平局**

## 🕹️ 操作方法

### 鼠标操作
- 🖱️ **点击棋盘**交叉点放置棋子
- 🎛️ **点击控制按钮**进行游戏操作

### 键盘快捷键
- `Ctrl + R` - 🆕 开始新游戏
- `Ctrl + Z` - ↩️ 悔棋（撤销上一步）
- `H` - 💡 切换提示显示
- `M` - 🔊 切换音效开关
- `ESC` - ❌ 隐藏获胜消息

## 🚀 在线试玩

直接访问 GitHub Pages：

```
https://[你的用户名].github.io/gomoku-game/
```

或本地运行：
```bash
git clone https://github.com/[你的用户名]/gomoku-game.git
cd gomoku-game
# 用浏览器打开 index.html
```

## 📁 项目结构

```
gomoku-game/
├── index.html          # 游戏主页面
├── style.css           # 现代化样式设计
├── game.js             # 完整的游戏逻辑
├── README.md           # 项目说明文档
├── LICENSE             # MIT 许可证
└── .gitignore          # Git 忽略文件
```

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **图形**: Canvas 2D API
- **音效**: Web Audio API
- **布局**: CSS Grid + Flexbox
- **设计**: 现代化深色主题，响应式设计
- **架构**: 面向对象编程 (OOP)

## 🎨 界面预览

### 游戏主界面
- 深色主题设计，保护眼睛
- 实时玩家状态显示
- 游戏统计面板
- 控制按钮区域
- 落子历史记录

### 棋盘设计
- 15×15 标准棋盘
- 天元和星位标记
- 棋子3D渐变效果
- 获胜连线高亮

## 🔧 开发说明

游戏使用模块化设计，主要类为 `GomokuGame`：

```javascript
class GomokuGame {
    // 棋盘管理
    // 游戏逻辑
    // 绘制系统
    // 音效系统
    // AI逻辑
    // 事件处理
}
```

### AI 算法
- 基础随机落子
- 获胜位置优先
- 防守策略（阻止对手获胜）
- 中心区域偏好

## 🌐 浏览器兼容性

| 浏览器 | 版本要求 | 状态 |
|--------|----------|------|
| Chrome | 60+ | ✅ 完美支持 |
| Firefox | 55+ | ✅ 完美支持 |
| Safari | 11+ | ✅ 完美支持 |
| Edge | 79+ | ✅ 完美支持 |
| 移动浏览器 | 最新版 | ✅ 响应式支持 |

## 📦 安装与运行

### 方法一：直接运行
1. 下载项目文件
2. 用现代浏览器打开 `index.html`
3. 开始游戏！

### 方法二：GitHub Pages
1. Fork 本仓库
2. 在仓库设置中启用 GitHub Pages
3. 访问生成的页面链接

### 方法三：本地开发
```bash
# 克隆仓库
git clone https://github.com/[你的用户名]/gomoku-game.git

# 进入目录
cd gomoku-game

# 启动本地服务器（可选）
python3 -m http.server 8000
# 或使用任何静态文件服务器

# 访问 http://localhost:8000
```

## 🤝 贡献指南

欢迎贡献！请按以下步骤：

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 **MIT 许可证** - 查看 [LICENSE](LICENSE) 文件了解详情。

## 👥 作者

- **OpenClaw AI 助手** - 初始版本开发
- **贡献者** - 欢迎你的加入！

## 🙏 致谢

- 感谢所有测试者和反馈者
- 灵感来源于传统五子棋游戏
- 使用 Font Awesome 图标
- 使用 GitHub Shields 徽章

## 📞 联系与支持

- 提交 [Issue](https://github.com/[你的用户名]/gomoku-game/issues) 报告问题
- 开启 [Discussion](https://github.com/[你的用户名]/gomoku-game/discussions) 进行讨论
- 通过 Pull Request 贡献代码

---

⭐ **如果喜欢这个项目，请给它一个 Star！** ⭐

🎮 **祝你游戏愉快！** 🎮