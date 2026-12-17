# hexo-theme-lovemiaow

一个受 [Docute](https://docute.js.org/) 启发的 Hexo 主题，适合个人笔记本、知识文档和中文博客。

[官方主题页](https://hexo.io/themes/) · [在线预览](https://lovemiaow.github.io/hexo-theme-lovemiaow/) · [问题反馈](https://github.com/loveMiaoW/hexo-theme-lovemiaow/issues)· [我的博客日记](https://lovemiaow.github.io/)

![hexo-theme-lovemiaow 预览](docs/screenshots/hexo-theme-lovemiaow.png)

## 功能

- Docute 风格顶部导航和左侧年份目录
- 按文章发布日期倒序排列，支持 `MMDD_` 标题前缀
- 浅色 / 深色模式，自动记忆选择
- Canvas 粒子连线背景
- 左右两侧独立的彩色渐变滚动条
- 移动端折叠菜单
- 适配 GFM 表格、任务清单、代码块、引用、脚注等 Markdown 格式
- 支持 `> [!NOTE]`、`> [!TIP]`、`> [!WARNING]` 等 Obsidian 提示块
- 图片等比缩放，避免宽图溢出
- 可选 Busuanzi 文章访问统计
- 归档、分类、标签页面

## 环境要求

- Hexo 7 或更高版本
- Node.js 18 或更高版本（推荐 Node.js 22 LTS）
- 站点安装 `hexo-renderer-ejs`（从旧主题切换时尤其需要）

## 安装

### 方式一：Git 克隆

进入你的 Hexo **站点目录**（不是主题目录）：

```bash
npm install hexo-renderer-ejs
git clone https://github.com/loveMiaoW/hexo-theme-lovemiaow.git themes/lovemiaow
```

编辑站点根目录的 `_config.yml`：

```yaml
theme: lovemiaow
```

### 方式二：通过 npm 从 GitHub 安装

```bash
npm install github:loveMiaoW/hexo-theme-lovemiaow hexo-renderer-ejs
```

然后同样将站点配置改为：

```yaml
theme: lovemiaow
```

### 从其他主题切换

建议先备份站点配置和 `source/` 目录。不同主题的文章 Front-matter、图片路径和自定义页面可能不同，切换后请逐项检查。

## 本地预览

在站点目录执行：

```bash
hexo clean
hexo generate
hexo server
```

打开 `http://localhost:4000`。

## 配置

复制主题的 `_config.yml` 到站点根目录的 `_config.lovemiaow.yml`，按需修改：

```yaml
nav:
  - title: 首页
    link: /
  - title: 归档
    link: /archives/
  - title: GitHub
    link: https://github.com/your-name/your-repo

sidebar_collapse: true
sidebar_date_prefix: true
home_description: 我的个人笔记本。

background:
  enabled: true
  count: 99
  color: '0,0,0'
  opacity: 0.5

visitor_count:
  enabled: true
```

Hexo 会合并站点配置和主题配置；在站点 `_config.lovemiaow.yml` 中声明的选项优先。

> Busuanzi 统计需要公网域名，通常不会统计 `localhost` 和 `127.0.0.1`。本地显示加载失败或被禁用属于正常现象。关闭 `visitor_count.enabled` 即可完全移除统计脚本。

## 写文章

在站点目录创建文章：

```bash
hexo new "我的文章"
```

编辑 `source/_posts/我的文章.md`：

```markdown
---
title: 我的文章
date: 2026-12-17 20:00:00
categories:
  - 随笔
tags:
  - 生活
---

正文内容……
```

侧边栏根据 `date` 自动按年份分组，年份内按日期倒序排列，不需要手工维护目录。

## Markdown 示例

### 引用与提示块

```markdown
> 普通引用内容。

> [!NOTE] 笔记标题
> 支持 Obsidian 风格提示块。

> [!WARNING]
> 没有标题时会自动显示“注意”。
```

支持的类型：`NOTE`、`TIP`、`IMPORTANT`、`WARNING`、`CAUTION`、`DANGER`、`ERROR`、`SUCCESS`、`QUESTION`、`INFO`、`TODO`。

### 代码块

````markdown
```javascript
console.log('Hello, hexo-theme-lovemiaow!');
```
````

### 表格与任务清单

```markdown
| 功能 | 状态 |
| --- | --- |
| 深色模式 | 已完成 |

- [x] 完成任务
- [ ] 待办事项
```

### 图片

推荐将图片放到 `source/images/`，正文使用以站点根目录开头的路径：

```markdown
![图片说明](/images/example.png)
```

不要使用 `C:/...` 等本机绝对路径。图片会自动按正文宽度等比缩放。

### 首页

主题会查找 `layout: welcome` 的页面作为首页。你可以创建 `source/welcome.md`：

```markdown
---
layout: welcome
title: 欢迎
---

# 我的笔记本

这里是我的个人知识库。
```

没有欢迎页时，首页显示 `home_description` 或站点描述。

## 目录结构

```text
hexo-theme-lovemiaow/
├── _config.yml
├── layout/
├── scripts/
├── source/
│   ├── css/
│   └── js/
├── demo/                 # 在线预览站源码
├── docs/screenshots/     # 主题截图
├── tools/test.js
└── package.json
```

## 本地开发

```bash
npm install
npm test
```

测试会检查主题目录结构、关键模板和 JavaScript 语法。预览站位于 `demo/`，运行方式见其 README。

## 预览站部署

推送 `demo/` 中的改动后，GitHub Actions 会自动将预览站发布到本仓库的 `gh-pages` 分支：

```text
https://lovemiaow.github.io/hexo-theme-lovemiaow/
```

## 许可证

本主题以 [Unlicense](LICENSE) 发布。部分样式和交互参考 Docute，相关 MIT 版权声明见 [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md)。
