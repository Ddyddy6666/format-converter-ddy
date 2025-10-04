# 贡献指南

感谢你考虑为 Format Converter by DDY 做出贡献！

## 📋 贡献方式

你可以通过以下方式参与项目：

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📝 改进文档
- 💻 提交代码
- 🌍 翻译文档

## 🐛 报告 Bug

在提交 Bug 前，请先检查 [Issues](https://github.com/Ddyddy6666/format-converter-ddy/issues) 确认问题未被报告。

### Bug 报告应包含

- **简洁的标题**：描述问题的核心
- **重现步骤**：详细的操作步骤
- **预期行为**：你期望发生什么
- **实际行为**：实际发生了什么
- **环境信息**：
  - 操作系统（Windows/Mac/Linux）
  - 浏览器版本
  - Node.js 版本（如适用）
- **截图或日志**：如果可能，提供截图或错误日志

### Bug 报告模板

```markdown
**描述问题**
简短描述发生了什么...

**重现步骤**
1. 打开 '...'
2. 点击 '...'
3. 滚动到 '...'
4. 看到错误

**预期行为**
应该显示...

**截图**
如果适用，添加截图

**环境**
- OS: [例如 Windows 11]
- 浏览器: [例如 Chrome 120]
- Node.js: [例如 18.17.0]
```

## 💡 功能建议

我们欢迎所有功能建议！请在 [Issues](https://github.com/Ddyddy6666/format-converter-ddy/issues) 中提交。

### 功能建议应包含

- **功能描述**：清晰描述你想要的功能
- **使用场景**：为什么需要这个功能
- **解决方案**：你认为应该如何实现
- **替代方案**：是否有其他可行方案

## 💻 提交代码

### 开发流程

#### 1. Fork 仓库

点击页面右上角的 "Fork" 按钮

#### 2. 克隆到本地

```bash
git clone https://github.com/Ddyddy6666/format-converter-ddy.git
cd format-converter-ddy
```

#### 3. 创建分支

```bash
# 从 main 分支创建新分支
git checkout -b feature/amazing-feature

# 或修复 Bug
git checkout -b fix/bug-description
```

**分支命名规范**：
- `feature/功能名称` - 新功能
- `fix/bug描述` - Bug 修复
- `docs/文档内容` - 文档更新
- `refactor/重构内容` - 代码重构
- `test/测试内容` - 添加测试

#### 4. 进行修改

```bash
# 安装依赖
npm install

# 启动开发服务器
npm start
```

#### 5. 测试你的修改

确保：
- 代码正常运行
- 没有引入新的 Bug
- 遵循项目代码风格

#### 6. 提交更改

```bash
# 添加文件
git add .

# 提交（使用有意义的提交信息）
git commit -m "feat: 添加批量转换功能"
```

**Commit 信息规范**：

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
类型(范围): 简短描述

[可选的详细描述]

[可选的 BREAKING CHANGE 说明]
```

**类型（type）**：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 添加测试
- `chore`: 构建过程或辅助工具变动

**示例**：
```bash
git commit -m "feat: 添加拖拽上传功能"
git commit -m "fix: 修复大文件转换超时问题"
git commit -m "docs: 更新 README 部署说明"
```

#### 7. 推送到 GitHub

```bash
git push origin feature/amazing-feature
```

#### 8. 创建 Pull Request

1. 访问你的 Fork 仓库页面
2. 点击 "Compare & pull request"
3. 填写 PR 描述（见下方模板）
4. 点击 "Create pull request"

### Pull Request 模板

```markdown
## 描述
简要描述这个 PR 做了什么

## 更改类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 文档更新
- [ ] 代码重构
- [ ] 性能优化

## 测试
- [ ] 本地测试通过
- [ ] 添加了新的测试
- [ ] 所有测试通过

## 截图（如适用）
添加截图展示变化

## 相关 Issue
Fixes #(issue 编号)

## 检查清单
- [ ] 代码遵循项目风格指南
- [ ] 进行了自我审查
- [ ] 添加了必要的注释
- [ ] 更新了相关文档
- [ ] 没有产生新的警告
- [ ] 添加了测试证明修复有效
```

## 📝 代码规范

### JavaScript 规范

- 使用 **2 个空格** 缩进
- 使用 **单引号** 包裹字符串
- 使用 **分号** 结尾
- 使用 **驼峰命名法** 命名变量和函数
- 添加有意义的 **注释**

### 文件命名

- 使用 **小写字母** 和 **连字符**
- 例如：`server.js`, `format-converter.js`

### 示例

```javascript
// ✅ 好的写法
const userName = 'DDY';
const convertFile = (markdown) => {
  // 转换逻辑
  return result;
};

// ❌ 不好的写法
const user_name = "DDY"
function ConvertFile(markdown){
  return result
}
```

## 🧪 测试

目前项目暂无自动化测试，但请确保：

1. **功能测试**：
   - 基础转换功能正常
   - 错误处理正确
   - UI 交互流畅

2. **浏览器兼容性**：
   - Chrome/Edge（最新版）
   - Firefox（最新版）
   - Safari（最新版）

3. **响应式测试**：
   - 桌面端（1920x1080）
   - 平板端（768x1024）
   - 移动端（375x667）

## 📚 文档

### 更新文档时

- 保持文档与代码同步
- 使用清晰的语言
- 添加示例和截图
- 检查链接有效性

### 文档结构

```
docs/
├── 技术报告.md          # 技术实现文档
├── 安全加固方案.md       # 安全相关
├── DEPLOY_RENDER.md     # Render 部署
└── DEPLOY_SERVER.md     # 服务器部署
```

## 🎨 UI/UX 改进

如果你想改进界面：

1. **保持一致性**：遵循现有设计风格
2. **响应式优先**：确保移动端体验
3. **无障碍性**：考虑键盘导航和屏幕阅读器
4. **提供截图**：展示前后对比

## 🌍 翻译

如果你想帮助翻译：

1. 在 `locales/` 目录创建新语言文件
2. 参考 `locales/zh-CN.json` 格式
3. 提交 PR

## ⚡ 快速链接

- [项目主页](https://github.com/Ddyddy6666/format-converter-ddy)
- [在线演示](https://format-converter-ddy.onrender.com)
- [提交 Issue](https://github.com/Ddyddy6666/format-converter-ddy/issues/new)
- [查看 Issues](https://github.com/Ddyddy6666/format-converter-ddy/issues)

## 💬 联系方式

有任何问题？

- 💬 [GitHub Discussions](https://github.com/Ddyddy6666/format-converter-ddy/discussions)
- 📧 Email: Dudy0550@163.com

## 📄 许可证

通过贡献，你同意你的贡献将在 [ISC License](LICENSE) 下发布。

---

**再次感谢你的贡献！** 🎉
