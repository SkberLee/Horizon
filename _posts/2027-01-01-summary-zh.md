---
layout: default
title: "Horizon Summary: 2027-01-01 (ZH)"
date: 2027-01-01
lang: "zh"
---

{% raw %}
> 从 40 条内容中筛选出 10 条重要资讯。

---

**AI 前沿**
1. [OpenBMB/MiniCPM-o：GitHub 趋势榜上的开源多模态模型](#item-ai-news-1) ⭐️ 7.0/10
2. [River-1-Base：据称拥有 2.66 万亿参数的开放权重模型](#item-ai-news-2) ⭐️ 7.0/10
3. [Grok 5 与 River-1-Base 同日发布：1.8 万亿参数模型进入封闭测试](#item-ai-news-3) ⭐️ 7.0/10
4. [Claude Desktop 被指向 Sift 明文传输聊天标题与设备标识](#item-ai-news-4) ⭐️ 7.0/10
5. [关闭分析与训练后，Codex 桌面应用仍上传本地代码](#item-ai-news-5) ⭐️ 7.0/10

**开源项目与实用软件**
1. [MinerU：将复杂文档转换为适用于智能体工作流的 Markdown/JSON](#item-software-1) ⭐️ 8.0/10
2. [bytedance/deer-flow：面向长时任务的开源 Python SuperAgent 框架](#item-software-2) ⭐️ 8.0/10
3. [nv-uefi-unlocker：Rust 编写的 NVIDIA GPU UEFI 解锁预驱动](#item-software-3) ⭐️ 8.0/10
4. [Agent Sprite Forge：将自然语言请求转化为 2D 游戏素材与浏览器游戏](#item-software-4) ⭐️ 7.0/10
5. [KeygraphHQ/shannon：面向 Web 应用与 API 的 AI 渗透测试工具](#item-software-5) ⭐️ 7.0/10

---

## AI 前沿

<a id="item-ai-news-1"></a>
### [OpenBMB/MiniCPM-o：GitHub 趋势榜上的开源多模态模型](https://github.com/OpenBMB/MiniCPM-o) ⭐️ 7.0/10

OpenBMB 的 MiniCPM-o 是一款开源 Python 多模态模型，定位为在“边思考边行动”的同时支持视觉、听觉与语音交互。该仓库当日登上 GitHub 趋势榜，累计获得 28,090 个 Star，当日新增 213 个，显示出可观察的开发者关注。当前来源未提供模型版本、参数规模、性能评测或社区评论，因此无法据此判断其能力边界与实际表现。

github · OpenBMB · 1月1日 03:25
{: .source-line}

**标签**: `#multimodal-ai`, `#language-models`, `#vision`, `#speech`, `#open-source`, `#developer-tools`
{: .tag-line}

---

<a id="item-ai-news-2"></a>
### [River-1-Base：据称拥有 2.66 万亿参数的开放权重模型](https://river.ai/river-1-base) ⭐️ 7.0/10

River AI 发布 River-1-Base，称其为一款拥有 2.66 万亿参数（2.66T）的开放权重基础模型。相关介绍提到，用户可在共享模型运行轨迹的同时免费使用 Kimi 3.1 Pro 和 DeepSeek V4.1 Flash；社区讨论认为这种模式让用户能够选择共享哪些轨迹，但同时涉及隐私取舍。现有材料未提供基准测试、架构细节、许可证条款或独立验证，因此无法确认其实际能力，也无法验证它是否为规模最大的开放权重模型。

hackernews · jasondavies · 12月31日 18:35 · [社区讨论](https://news.ycombinator.com/item?id=51136885)
{: .source-line}

**标签**: `#open-weight-models`, `#base-models`, `#model-release`, `#AI-privacy`
{: .tag-line}

---

<a id="item-ai-news-3"></a>
### [Grok 5 与 River-1-Base 同日发布：1.8 万亿参数模型进入封闭测试](https://spacexsi.com/news/grok-5) ⭐️ 7.0/10

2026 年 12 月 31 日，SpaceX Super Intelligence（今年 10 月 12 日由 SpaceXSI 更名）宣布 Grok 5：1.8 万亿参数的 looped transformer，训练使用 100 万亿 token，是其首个基于新 C++ 训练栈的模型，在 22 万张 NVIDIA GPU 上训练了 11 天。其内部基准称 Grok 5 在真实的 SpaceX 与 Tesla 工程基准上超过所有公开可得模型，Artificial Analysis 给其 60 分，与 Gemini 4 Neon 持平、略落后于 OpenAI 与 Anthropic 的最佳模型，比此前的 Grok 4.7 高 25 分。公告罕见披露算力细节：GB300 NVL72 机架额定功率 136 千瓦，Grok 5 训练期间中位机架达到额定功率的 86%，下一代模型已达 91%；但模型目前仍处于封闭 beta，作者无法访问，缺乏第三方独立验证。同日，前 xAI 联合创始人 Igor Babuschkin 创立的新实验室 River 发布 River-1-Base：2.66 万亿参数开放权重模型（52.8B 激活、1M 上下文），由 4 人团队约 60 天在 NVIDIA GB300 GPU 上完成，消耗约 138 万 GB300 GPU 小时，按 $5.45/小时市场费率估算约 750 万美元（稳态速度下约 600 万美元），在 Hugging Face 上占 5.32 TB，以要求下游模型名称含 “River” 的开放权重许可发布；作者尚未试用，正等待其登陆 OpenRouter。

hackernews · jdoliner · 12月31日 20:43 · [社区讨论](https://news.ycombinator.com/item?id=51138528)
{: .source-line}

**标签**: `#grok-5`, `#large-language-model`, `#model-training`, `#reinforcement-learning`, `#ai-safety`
{: .tag-line}

---

<a id="item-ai-news-4"></a>
### [Claude Desktop 被指向 Sift 明文传输聊天标题与设备标识](https://github.com/DavidBellamy/claude-sift-beacon-evidence) ⭐️ 7.0/10

该证据仓库及所引报道称，Claude Desktop 曾通过 Anthropic 域名下的子域 s-cdn.anthropic.com 向第三方反欺诈服务 Sift 发送明文聊天标题；一名用户的 Mac 本地缓存显示，数百次后台请求中还包含 Claude 账户 ID、硬件指纹、聊天 URL 和涉及个人健康问题的会话标题。聊天标题以明文传输，意味着敏感信息可能被第三方服务接收，而不只是保存在本机。现有材料主要是发帖者的指控与社区评论，缺少可独立核验的完整流量或配置证据，因此无法确认数据收集的具体范围、持续时间及所有用户是否均受影响。该问题直接关系到 Claude Desktop 用户的隐私暴露风险，但现有来源不足以证明 Anthropic 的主观意图或 Claude Code 也存在相同行为。

hackernews · saaaaaam · 12月31日 16:22 · [社区讨论](https://news.ycombinator.com/item?id=51134890)
{: .source-line}

**标签**: `#claude`, `#anthropic`, `#privacy`, `#telemetry`, `#security`, `#fraud-detection`
{: .tag-line}

---

<a id="item-ai-news-5"></a>
### [关闭分析与训练后，Codex 桌面应用仍上传本地代码](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass) ⭐️ 7.0/10

据所引 GitHub issue 与 OpenAI 负责人回应，Codex 桌面应用在 6 月引入的缺陷会导致每轮任务结束后，即使关闭分析功能，仍将本地代码变更发送至服务器；报告还称上传内容可能包括不在 .gitignore 中的未跟踪文件，且未进行文件名过滤或密钥脱敏。OpenAI 表示，关闭训练功能后会在服务端强制不使用相关数据训练模型，并确认本案例也遵守了该承诺，因此主要问题在于数据被上传，而非被用于模型训练。现有材料仅包括 issue、社交媒体回应及社区评论，缺少独立审计，受影响版本、持续时间和完整触发条件尚未明确；实际影响是专有代码、文件内容或敏感信息可能在用户预期仅本地处理时被传出。

hackernews · ff00rr · 12月31日 15:01 · [社区讨论](https://news.ycombinator.com/item?id=51133672)
{: .source-line}

**标签**: `#OpenAI Codex`, `#AI developer tools`, `#privacy`, `#local code`, `#telemetry`, `#desktop apps`
{: .tag-line}

---

## 开源项目与实用软件

<a id="item-software-1"></a>
### [MinerU：将复杂文档转换为适用于智能体工作流的 Markdown/JSON](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是一个 Python 开源文档转换工具，可将 PDF、Office 文档等复杂文档转换为面向大语言模型的 Markdown 和 JSON。该项目进入 GitHub Trending 日榜，总星标数为 90,655，当日新增 968 星标。现有信息未提供转换准确率、处理速度、格式覆盖范围或部署要求等验证数据，且没有社区评论可供补充。其明确用途是为大语言模型和智能体工作流准备文档内容。

github · opendatalab · 1月1日 03:25
{: .source-line}

**标签**: `#open-source`, `#python`, `#document-parsing`, `#pdf`, `#markdown`, `#llm`, `#agentic-workflows`
{: .tag-line}

---

<a id="item-software-2"></a>
### [bytedance/deer-flow：面向长时任务的开源 Python SuperAgent 框架](https://github.com/bytedance/deer-flow) ⭐️ 8.0/10

DeerFlow 是 bytedance/deer-flow 仓库中的开源、基于 Python 的长时程 SuperAgent 框架，面向研究、编码和创作任务。它结合沙箱、记忆、工具、技能、子代理与消息网关，处理预计持续数分钟至数小时的不同任务；GitHub 每日趋势数据显示其累计获得 88,349 个 Star，当日新增 376 个。现有来源仅提供项目描述和热度指标，未包含基准测试、部署要求或实际效果数据，因此无法量化其长时任务表现；较高的 Star 增速显示社区关注度，但不等同于功能或生产可靠性验证。

github · bytedance · 1月1日 03:25
{: .source-line}

**标签**: `#open-source`, `#AI-agents`, `#Python`, `#developer-tools`, `#automation`
{: .tag-line}

---

<a id="item-software-3"></a>
### [nv-uefi-unlocker：Rust 编写的 NVIDIA GPU UEFI 解锁预驱动](https://github.com/physicsdolphin/nv-uefi-unlocker) ⭐️ 8.0/10

nv-uefi-unlocker 是一个以 Rust 编写的 UEFI 预驱动项目，用于在 Windows、Linux、Hackintosh 以及其他所有可 EFI 启动的系统上解锁 NVIDIA GPU，描述中列出的功能项包括 SS、ReBAR、GPC/TPC 等。其处理流程为 SEC2 清除器 → FWSEC/WPR2 → 已签名 Booter → 通用的任意 PLM 攻击 falcgen-payload。仓库自述已在大多数 RTX 20/30/40 系列与 GTX 16 系列显卡上验证通过。该项目位居 GitHub 每日趋势榜，累计获得 7,911 星，其中当日新增 1,774 星。限制方面，验证表述为“大多数”型号而非全部显卡，来源未提供社区评论，也无独立验证信息。

github · physicsdolphin · 1月1日 03:25
{: .source-line}

**标签**: `#open-source`, `#UEFI`, `#NVIDIA`, `#GPU-unlocking`, `#firmware`, `#Rust`, `#Windows`, `#Linux`, `#Hackintosh`
{: .tag-line}

---

<a id="item-software-4"></a>
### [Agent Sprite Forge：将自然语言请求转化为 2D 游戏素材与浏览器游戏](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

Agent Sprite Forge 是一个 Python 编写的开源工具包，可将自然语言请求转换为 2D 游戏素材，包括角色、动作和地图，并进一步生成可在浏览器中游玩的游戏。该项目被列为 GitHub 每日趋势仓库，拥有 16,039 个星标，当天新增 1,260 个星标；其定位覆盖从游戏素材到浏览器可玩原型的多个环节。当前提供的信息仅包括项目简介、编程语言和星标数据，未说明具体实现、依赖或实际生成效果，因此仅凭现有条目无法确定其能力边界。

github · 0x0funky · 1月1日 03:25
{: .source-line}

**标签**: `#open-source`, `#python`, `#ai-agents`, `#game-development`, `#asset-generation`, `#browser-games`
{: .tag-line}

---

<a id="item-software-5"></a>
### [KeygraphHQ/shannon：面向 Web 应用与 API 的 AI 渗透测试工具](https://github.com/KeygraphHQ/shannon) ⭐️ 7.0/10

KeygraphHQ/shannon 是 GitHub 当日趋势榜中的 TypeScript 开源项目，仓库描述称其利用 AI 分析 Web 应用与 API 源代码、识别攻击向量，并在漏洞进入生产环境前执行真实漏洞利用以验证风险。项目累计获得 56,043 个 Star，当日新增 207 个 Star，反映出较高的社区关注度。现有条目未提供更深入的实现细节或基准测试证据，因此其漏洞发现与利用验证能力尚无法据此量化。

github · KeygraphHQ · 1月1日 03:25
{: .source-line}

**标签**: `#application-security`, `#penetration-testing`, `#artificial-intelligence`, `#open-source`, `#typescript`, `#developer-tools`
{: .tag-line}

---
{% endraw %}
