# WorldLex · 语境世界

**Learn languages by exploring worlds.** 在可观察、可操作的世界里，学会用英语完成一件事。

读到 *Put the ball under the desk.*，你能把球放对位置。第二天换成车站、行李箱和长椅，听到 *Put the suitcase under the bench.*，你还能做到吗？WorldLex 把这个差别当作学习效果的检验。

## 从这里开始

| 读者 | 文档 | 回答的问题 |
| --- | --- | --- |
| 产品与内容 | [项目章程与讨论归档](docs/product/vision.md) | 为什么做，哪些想法值得保留，哪些要舍弃 |
| 产品、设计与 QA | [产品需求文档 PRD 0.1](docs/product/prd.md) | 第一版服务谁，怎么用，什么算学会 |
| 课程设计 | [内容设计手册](docs/product/curriculum.md) | 怎样选词、造场景、发现伪理解 |
| 开发 | [Technical Spec 0.1](docs/engineering/spec.md) | 世界模型、判定、状态与技术边界 |
| AI 与评测 | [AI 设计与评测](docs/engineering/ai.md) | 生成什么，怎样审核，出错怎么办 |
| 维护者 | [交付计划与验收矩阵](docs/delivery/plan.md) | 按什么顺序做，如何验证、发布、回退 |
| 贡献者与 AI 助手 | [贡献指南](CONTRIBUTING.md) · [AGENTS.md](AGENTS.md) | 如何安全地做一次可审查的改动 |

## 当前阶段

M0 工程样例已具备本地运行条件。用一间书房和一个车站验证同一套空间语义。试学、3D 世界和在线导师均在后续计划中。PRD 中的目标与实验门槛均为提案，进度以交付计划及合并记录为准。

长期技术基线为 pnpm workspace、Vue 3、TypeScript、Vite。AI 负责协助内容创作与个性化解释，核心任务由可复查的规则判定。未经审核的生成内容不能进入课程。

仓库以中文维护产品与工程文档，教学语料保留自然英文。

## 本地运行

使用 Node.js 24.24.0（见 .node-version）和 pnpm 11.25.0。在仓库根目录执行。已安装对应 pnpm 时跳过第一行。

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的本地地址。点选四个方位，观察球与书桌的关系。切换到车站，按英文提示放置行李箱。首答计分，答错可以重试。点击「退出练习」或刷新页面会丢弃本轮。

## 检查与构建

```sh
pnpm check
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm check` 依次运行格式、静态分析、类型、单元与契约测试以及 Vite 构建。`pnpm test:e2e` 用生产构建启动临时预览，需先执行 `pnpm check` 或 `pnpm build`。已有 Chromium 可用环境变量 `CHROMIUM_PATH` 指定路径。详见 [M0 验证记录](docs/delivery/m0-verification.md)。

## AI 内容工具

离线校验使用本仓库样本，无须账号和模型密钥。

```sh
pnpm ai:draft check station under tools/author/sample.json
```

仅在已确认接口权限与预算时使用 `pnpm ai:draft live station under`。由终端或密钥管理器注入 `WORLDLEX_CHAT_URL`（完整 HTTPS 聊天接口）、`WORLDLEX_MODEL` 和 `WORLDLEX_API_KEY`。工具从进程环境读取，无须把凭证写入文件。网络模式会发送题目、场景和编写要求并可能产生费用。输出只供编辑审核，不能直接发布。接口与失败处理见 [AI 契约](docs/engineering/ai.md)。

| 路径 | 责任 |
| --- | --- |
| `apps/web` | Vue 3 学习体验与原创 SVG 插画 |
| `packages/core` | 场景、位置、语句、首答与结算 |
| `tools/author` | Node 端生成和校验，不进入前端 |
| `tests` | Playwright 用户路径 |
| `docs` | 产品、技术、验收和路线图 |
