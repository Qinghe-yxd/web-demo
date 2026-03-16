# Changelog

本文件记录项目所有重要变更。
格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/),
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### 新增
- 首页新增妇女节活动卡片，可跳转女性商品专场。
- 女性精选商品支持妇女节 8 折活动价，并在列表页、详情页和购物车中持续展示。

## [0.1.0] - 2026-03-16

### 新增
- 初始化 React 18 + Vite + TypeScript + Tailwind CSS 的购物网站用户端项目。
- 实现首页、商品列表页、商品详情页、购物车页与全局购物流程。
- 建立 HelloAGENTS 知识库、方案包与历史归档机制。

### 变更
- 通过 React Context + localStorage 实现购物车全局共享与持久化。
- 使用 Mock 数据提供 24 个商品、分类、轮播与推荐内容。
- 显式配置 Vite 使用 `esbuild` 压缩 CSS，以规避当前环境中的 `lightningcss` 绑定问题。
