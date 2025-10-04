# Format Converter by DDY

<div align="center">

![Format Converter Logo](https://via.placeholder.com/200x200.png?text=📝)

**一个简洁高效的 Markdown 到 Word 文档转换工具**

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Ddyddy6666/format-converter-ddy/pulls)

[在线演示](https://format-converter-ddy.onrender.com) · [报告Bug](https://github.com/Ddyddy6666/format-converter-ddy/issues) · [功能建议](https://github.com/Ddyddy6666/format-converter-ddy/issues)

</div>

---

## 📖 简介

**Format Converter by DDY** 是一个基于 Web 的文档格式转换工具，让你能够快速将 Markdown 文本转换为 Word 文档（.docx）。无需安装任何软件，打开浏览器即可使用。

### ✨ 核心特性

- 🚀 **快速转换** - 基于 Pandoc 引擎，转换速度快且准确
- 🎨 **现代化界面** - 精美的渐变设计 + 响应式布局
- 📱 **全平台支持** - 支持桌面端和移动端访问
- 🔒 **安全可靠** - 多层安全防护，保护用户数据
- 💯 **完全免费** - 开源项目，永久免费使用
- ⚡ **即时下载** - 转换完成后自动下载，无需等待

---

## 🎯 在线体验

👉 **[立即体验 Format Converter](https://format-converter-ddy.onrender.com)**

第一次访问可能需要等待 30 秒唤醒服务器（免费托管限制）

---

## 📸 界面预览

<div align="center">

### 主界面
![主界面截图](https://via.placeholder.com/800x500.png?text=Main+Interface)

### 转换过程
![转换过程](https://via.placeholder.com/800x500.png?text=Converting)

### 转换成功
![转换成功](https://via.placeholder.com/800x500.png?text=Success)

</div>

> 💡 **提示**: 部署后请替换上方占位图片为实际截图

---

## 🛠️ 技术栈

<table>
  <tr>
    <td align="center"><strong>后端</strong></td>
    <td align="center"><strong>前端</strong></td>
    <td align="center"><strong>安全</strong></td>
  </tr>
  <tr>
    <td>
      • Node.js<br>
      • Express.js<br>
      • Pandoc<br>
      • PM2
    </td>
    <td>
      • HTML5<br>
      • CSS3<br>
      • JavaScript (ES6+)<br>
      • 响应式设计
    </td>
    <td>
      • Helmet<br>
      • Express Rate Limit<br>
      • CORS<br>
      • Input Sanitization
    </td>
  </tr>
</table>

---

## 📦 快速开始

### 环境要求

确保你的系统已安装以下软件：

- **Node.js** >= 14.0.0 ([下载地址](https://nodejs.org/))
- **Pandoc** >= 2.0 ([下载地址](https://pandoc.org/installing.html))
- **Git** ([下载地址](https://git-scm.com/downloads))

### 安装步骤

#### 1. 克隆仓库

```bash
git clone https://github.com/Ddyddy6666/format-converter-ddy.git
cd format-converter-ddy
```

#### 2. 安装依赖

```bash
npm install
```

#### 3. 安装 Pandoc

**Windows:**
```powershell
# 下载安装包
https://github.com/jgm/pandoc/releases/latest

# 安装后将 Pandoc 添加到系统 PATH
```

**macOS:**
```bash
brew install pandoc
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install pandoc
```

#### 4. 启动服务

```bash
npm start
```

#### 5. 访问应用

打开浏览器访问：
```
http://localhost:3000
```

---

## 📖 使用说明

### 基本使用

1. **输入 Markdown**：在文本框中粘贴或输入 Markdown 内容
2. **点击转换**：点击"转换为 Word"按钮
3. **自动下载**：等待几秒，Word 文档将自动下载

### 快捷键

- **快速转换**: `Ctrl + Enter` (Windows) / `Cmd + Enter` (Mac)
- **清空内容**: 点击"清空"按钮

### 支持的 Markdown 语法

| 语法类型 | 示例 | 支持 |
|---------|------|------|
| 标题 | `# H1` ~ `###### H6` | ✅ |
| 加粗 | `**粗体**` | ✅ |
| 斜体 | `*斜体*` | ✅ |
| 删除线 | `~~删除~~` | ✅ |
| 列表 | `- 项目` / `1. 项目` | ✅ |
| 链接 | `[文本](url)` | ✅ |
| 图片 | `![alt](url)` | ✅ |
| 代码块 | ` ```code``` ` | ✅ |
| 表格 | `| 列1 | 列2 |` | ✅ |
| 引用 | `> 引用文本` | ✅ |

---

## 🚀 部署指南

### 部署到 Render（推荐，免费）

详细步骤请查看：[Render 部署教程](./docs/DEPLOY_RENDER.md)

**快速步骤：**
1. Fork 本仓库
2. 在 [Render](https://render.com) 创建账号
3. 连接 GitHub 仓库
4. 点击部署，等待 5-10 分钟

### 部署到自己的服务器

详细步骤请查看：[服务器部署教程](./docs/DEPLOY_SERVER.md)

---

## 📂 项目结构

```
format-converter-ddy/
├── public/                 # 前端静态资源
│   └── index.html         # 主页面
├── github/                # GitHub 所需文件
│   ├── README.md          # 本文件
│   ├── LICENSE            # 开源协议
│   ├── .gitignore         # Git 忽略规则
│   ├── CONTRIBUTING.md    # 贡献指南
│   └── 提交步骤清单.md     # GitHub 操作指南
├── docs/                  # 文档目录
│   ├── 技术报告.md         # 技术文档
│   ├── 安全加固方案.md     # 安全文档
│   ├── DEPLOY_RENDER.md   # Render 部署
│   └── DEPLOY_SERVER.md   # 服务器部署
├── temp/                  # 临时文件（自动创建）
├── logs/                  # 日志文件（自动创建）
├── server.js              # Express 服务器
├── package.json           # 项目配置
└── 使用说明.md             # 用户使用文档
```

---

## 🔒 安全性

本项目实施了多层安全防护措施：

| 防护措施 | 说明 |
|---------|------|
| ✅ 防命令注入 | 使用 `execFile` 代替 `exec` |
| ✅ 速率限制 | 每分钟最多 10 次请求 |
| ✅ 输入验证 | 限制文件大小和内容 |
| ✅ 安全响应头 | 使用 Helmet 中间件 |
| ✅ HTTPS 支持 | 强制加密传输 |
| ✅ CORS 策略 | 限制跨域请求来源 |
| ✅ 临时文件清理 | 自动清理过期文件 |

详细安全分析：[安全加固方案](./docs/安全加固方案.md)

---

## 🤝 贡献

欢迎所有形式的贡献！无论是报告 Bug、提出功能建议还是提交代码。

### 如何贡献

1. **Fork 本仓库**
2. **创建功能分支** (`git checkout -b feature/AmazingFeature`)
3. **提交更改** (`git commit -m 'Add some AmazingFeature'`)
4. **推送到分支** (`git push origin feature/AmazingFeature`)
5. **开启 Pull Request**

详见：[贡献指南](./github/CONTRIBUTING.md)

### 贡献者

感谢所有贡献者的付出！

<a href="https://github.com/Ddyddy6666/format-converter-ddy/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Ddyddy6666/format-converter-ddy" />
</a>

---

## 📋 开发路线图

- [x] 基础 Markdown 转 Word 功能
- [x] 安全防护机制
- [x] 响应式界面设计
- [ ] 支持文件拖拽上传
- [ ] 支持批量转换
- [ ] 支持更多格式（PDF、HTML、LaTeX）
- [ ] 添加自定义样式模板
- [ ] 实时预览功能
- [ ] 暗黑模式
- [ ] 多语言支持（中/英）
- [ ] 转换历史记录

---

## 📊 统计信息

![GitHub stars](https://img.shields.io/github/stars/Ddyddy6666/format-converter-ddy?style=social)
![GitHub forks](https://img.shields.io/github/forks/Ddyddy6666/format-converter-ddy?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/Ddyddy6666/format-converter-ddy?style=social)

---

## 📄 许可证

本项目采用 **ISC License** 开源协议。

详见 [LICENSE](./LICENSE) 文件。

---

## 👨‍💻 作者

**DDY**

- 🌐 GitHub: [@Ddyddy6666](https://github.com/Ddyddy6666)
- 📧 Email: Dudy0550@163.com

---

## 🙏 致谢

感谢以下开源项目：

- [Pandoc](https://pandoc.org/) - 强大的文档转换引擎
- [Express.js](https://expressjs.com/) - 灵活的 Node.js Web 框架
- [Helmet](https://helmetjs.github.io/) - Express 安全中间件
- [Node.js](https://nodejs.org/) - JavaScript 运行时

---

## 📞 联系方式

- 💬 **Issues**: [提交问题](https://github.com/Ddyddy6666/format-converter-ddy/issues)
- 📧 **Email**: Dudy0550@163.com

---

## ❓ 常见问题

<details>
<summary><strong>Q: 转换失败怎么办？</strong></summary>

请检查：
1. Pandoc 是否正确安装
2. Markdown 语法是否正确
3. 文件大小是否超过限制（最大 5MB）
4. 查看浏览器控制台错误信息
</details>

<details>
<summary><strong>Q: 支持哪些 Markdown 语法？</strong></summary>

支持 GitHub Flavored Markdown (GFM) 标准，包括：
- 标题、列表、表格
- 加粗、斜体、删除线
- 代码块、引用
- 链接、图片
</details>

<details>
<summary><strong>Q: 转换的文档是否保存在服务器？</strong></summary>

不会。临时文件在下载完成后立即删除，服务器不保存任何用户数据。
</details>

<details>
<summary><strong>Q: 可以自定义 Word 文档样式吗？</strong></summary>

当前版本使用 Pandoc 默认样式。未来版本将支持自定义模板。
</details>

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！⭐**

Made with ❤️ by DDY

</div>
