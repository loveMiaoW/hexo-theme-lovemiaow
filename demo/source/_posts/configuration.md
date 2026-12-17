---
title: 主题配置指南
date: 2026-12-16 19:00:00
categories: [使用指南]
tags: [配置]
---

# 主题配置指南

所有选项都在主题根目录的 `_config.yml` 中。站点可以通过 `_config.lovemiaow.yml` 覆盖这些默认值。

## 导航

```yaml
nav:
  - title: 首页
    link: /
  - title: 归档
    link: /archives/
```

## 侧边栏

```yaml
sidebar_collapse: true
sidebar_date_prefix: true
```

侧边栏根据文章 Front-matter 中的 `date` 自动生成，不需要手工维护目录。

## 背景

```yaml
background:
  enabled: true
  count: 99
  color: '0,0,0'
  opacity: 0.5
```

将 `enabled` 改为 `false` 即可关闭 Canvas 背景。
