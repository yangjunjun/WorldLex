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

项目立项。先交付 M0 工程样例，用一间书房和一个车站验证同一套空间语义，再依据学习结果决定 3D 和主题世界的投入。PRD 中的目标与实验门槛均为提案，进度以交付计划及合并记录为准。

长期技术基线为 pnpm workspace、Vue 3、TypeScript、Vite。AI 负责协助内容创作与个性化解释，核心任务由可复查的规则判定。未经审核的生成内容不能进入课程。

仓库以中文维护产品与工程文档，教学语料保留自然英文。
