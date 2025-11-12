# 🥋 KOF_REACT — HTML / JS (ES6) Fighting Demo

![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![MIT License](https://img.shields.io/badge/License-MIT-green)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-lightgrey?logo=github)

> 🎮 A lightweight King of Fighters–style 2D fighting game prototype built with **HTML + CSS + JavaScript (ES6)**.  
> 基于 **HTML + CSS + JavaScript (ES6)** 构建的《拳皇风格》2D 对战游戏原型。

![screenshot](static/images/screenshot.png)

---

## 🧭 Table of Contents / 目录

- [📖 Introduction 项目简介](#-introduction-项目简介)
- [✨ Features 特性](#-features-特性)
- [⚙️ Tech Stack 技术栈](#️-tech-stack-技术栈)
- [📂 Project Structure 项目结构](#-project-structure-项目结构)
- [🚀 Getting Started 快速开始](#-getting-started-快速开始)
- [🎮 Controls 操作说明](#-controls-操作说明)
- [🧩 Architecture 架构设计](#-architecture-架构设计)
- [🐞 Troubleshooting 常见问题](#-troubleshooting-常见问题)
- [📈 Roadmap 后续计划](#-roadmap-后续计划)
- [🌐 GitHub Pages 部署](#-github-pages-部署)
- [🤝 Contributing 贡献](#-contributing-贡献)
- [📜 License 许可](#-license-许可)
- [🙏 Acknowledgements 致谢](#-acknowledgements-致谢)

---

## 📖 Introduction 项目简介

**KOF_REACT** 是一个基于原生 **HTML + CSS + ES6** 实现的 2D 对战游戏页面。  
项目灵感来自《The King of Fighters》，专注于实现基础的游戏状态机、动画渲染、UI 组件（血条/倒计时）与键盘交互。

> This project recreates a small-scale fighting game scene inspired by KOF 2001, showcasing modular JavaScript architecture, real-time animations, and player input control.

---

## ✨ Features 特性

| 功能          | 描述                                 |
| ------------- | ------------------------------------ |
| 🎮 双角色渲染 | 支持左右镜像角色、独立状态管理       |
| 🕹️ 键盘控制   | 移动 / 跳跃 / 攻击动作               |
| ⏱️ 倒计时系统 | 居中计时显示，独立 UI 层             |
| ❤️ 血条 UI    | 顶部 HP 条可扩展渐变和扣血动画       |
| 🧩 状态机架构 | 角色行为以状态切换管理               |
| 🌄 背景图层   | 精灵式背景与人物渲染                 |
| 🪶 模块化设计 | `import/export` + `class` ES6 架构   |
| ⚡ 扩展性强   | 可添加碰撞检测、受击反馈、胜负判断等 |

---

## ⚙️ Tech Stack 技术栈

| 分类     | 技术                                      |
| -------- | ----------------------------------------- |
| 语言     | HTML5, CSS3, JavaScript (ES6)             |
| 架构     | 面向对象 + 模块化 (class + import/export) |
| 渲染     | DOM / Canvas 结合                         |
| 编辑器   | VS Code + Live Server                     |
| 动画     | `requestAnimationFrame()`                 |
| 可选扩展 | Web Audio API, LocalStorage 记录分数等    |

---

## 📂 Project Structure 项目结构

```text
KOB_REACT/
├─ static/
│  ├─ css/                      # 样式文件
│  ├─ images/
│  │  ├─ background/            # 背景图片
│  │  ├─ player/                # 角色精灵图
│  │  └─ screenshot.png         # 项目截图
│  └─ js/
│     ├─ ac_game_object/        # 基类：生命周期管理（start, update, destroy）
│     ├─ controller/            # 键盘控制逻辑
│     ├─ game_map/              # 地图与渲染逻辑
│     ├─ player/                # 玩家类（状态机、移动、跳跃等）
│     ├─ utils/                 # 工具模块
│     └─ base.js                # 主循环逻辑与注册
├─ template/                    # HTML 模板（index.html）
└─ README.md                    # 项目说明文件
```
