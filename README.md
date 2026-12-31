<p align="center">
  <a href="https://bharinosha.github.io/t3code/"><img src="docs/assets/banner.svg" alt="t3code" width="100%"></a>
</p>

<p align="center"><a href="https://bharinosha.github.io/t3code/"><b>⬆ 使用文档 · Docs</b></a></p>

<div align="center">

# t3code · Coding Agent 的开源控制面

**The open-source control plane for coding agents** — 在任意电脑或手机上控制 Claude Code、Codex 等 Agent：桌面端 / Web / iOS / Android / CLI。

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![keyword](https://img.shields.io/badge/keyword-t3code-7c3aed?style=flat-square)](https://github.com/bharinosha/t3code)

</div>

---

## 它是什么

T3 Code 是 **coding agent 的开源控制面**：把 Claude Code / Codex 等 agent 接进来，从一个地方（桌面 / 网页 / 手机）看会话、发任务、改代码。

- **多端**：桌面（Electron）、Web、iOS、Android、CLI
- **多 Agent**：Claude Code / Codex / 更多
- **会话管理**：实时看 agent 输出与 diff
- **自托管**：server + web + mobile 全套源码

## 快速开始

```bash
git clone https://github.com/bharinosha/t3code
cd t3code

pnpm install
pnpm dev
```

## 目录

| 路径 | 作用 |
|---|---|
| `apps/` | server / web / mobile / desktop / mobile-nitro |
| `packages/` | 共享包（client-runtime 等） |
| `native/` · `infra/` · `evals/` | 原生模块 / 基础设施 / 评测 |
| `docs/` | 用户文档与开发文档 |

## 常见问题

**t3code 是什么？** — 控制 Claude Code / Codex 等 coding agent 的开源控制面。

**怎么部署？** — 克隆后 `pnpm install && pnpm dev`，或按 `docs/` 的说明自托管。

## 许可

MIT，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
