# A 的 W6 贡献、反思依据与 PDP 准备

整理日期：2026-12-03。正式个人反思使用官方五部分 Word 模板，留在私人目录。本页是可共享的事实与准备状态，不是替代个人报告，也不证明已经提交。

## 可用于视频的五条事实

1. Mingle 的目标是基于共同兴趣建立潜在社交联系；初期桌面调研给出了筛选、共同兴趣提示和空结果恢复的问题。[A 调研](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/team-plan/research/week1/A_discovery_research.md)。
2. A 任务线建立单体 Java 浏览器基线并承担发现、共享界面、活动与整合；B–F 的模块归属保留，代码及自动检查有 Codex 辅助。[职责](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/team-plan/15_contribution_and_ownership.md)。
3. #26 处理本地与 main 差异，保留 B 的窄屏修复及 D 的幂等逻辑。丢失回执显示 Delivery unconfirmed，并以同一 clientMessageId 重试。[PR #26](https://github.com/hansu650/thematic-friend-finder/pull/26)。
4. #29 是真实的首次候选启动失败→回归→修复事件；随后实际 ZIP 的英文启动、数据和重启通过。[PR #29](https://github.com/hansu650/thematic-friend-finder/pull/29)。
5. 交付身份可查，但最终人工验收、素材决定及独立复现仍需真实完成；演示应同时说明结果和限制。[验收整合](./W5_acceptance_and_F_review.md)。

## A 可用的英文短口播

My recorded role was Scrum Master and Lead Developer, with responsibility for the shared baseline, discovery and integration. I used Codex for substantial implementation and technical checks, so the evidence distinguishes that assistance from personal review. One important integration case was uncertain chat delivery. The server could already have saved a message even when its response was lost. The revised interface shows “Delivery unconfirmed” and offers a real Retry button using the same logical message identifier. This preserves D's backend duplicate-prevention behaviour and B's responsive fix. Another lesson came from a candidate that passed source checks but failed when launched in a fresh PowerShell process. The regression and real-package retest made the handover more reliable. The remaining gates are human acceptance, independent reproduction and the itemised material decisions; automated checks alone do not close them.

这是可用提纲，未记录实际朗读或计时。完整小组讲稿仍以 [30 页版](./W6_demo_script.md) 为准；不把这段追加到现有 14 分钟预算而不重新计时。

## 反思的五部分证据

| 官方部分 | 已准备的事实与分析方向 | 只能由本人补的内容 |
|---|---|---|
| Your Project | W1 Recipe Finder 计划与 Group 2 实际分组；MVP候选、版本与未完成验收 | 选题前后的真实感受、喜欢或困难的具体体验 |
| Your Team | 五人到六人的记录、角色演变、B/D 改动被保留；Tuckman 作为待本人核对的解释 | 一次实际协作/分歧/帮助及其影响；不能从缺评审记录推断队友态度 |
| Project Management | PR 日历、看板滞后、候选一致性、真实失败和复测 | 本人实际组织过的活动及效果；不虚构例会或已用工时 |
| Ethical and Legal Considerations | 隐私/权限、虚构测试数据、来源说明、逐项素材待办 | 自己真正读过并能说明的来源；与 C 的最终选择 |
| Professional Development | A 的整合责任、AI 辅助范围、可验证的具体技能任务 | 一次本人亲手做过的操作、起点与结果；PDP 目标是否采纳 |

私人修订稿已纠正旧稿中没有证据的感受、冲突原因、独立代码/测试执行和技术熟练度表述；不把“12 页旧提纲”继续当作当前演示方案。五处 PERSONAL INPUT 和最终视频 URL 保留为明确待填项。

## PDP：可衡量的建议，待秦天采纳

| 起点/依据 | 可用证据 | 下一步与建议日期 | 成功判据 |
|---|---|---|---|
| W1 计划希望练习匹配、数据库和测试；没有定位到独立的前置 PDP | #26/#29 代码、失败及复测 | 12 月 10 日前亲自讲解并跑一个 Retry 场景 | 能解释权限、重试 ID 与去重，记录真实结果及所需帮助 |
| 计划包含代码评审；已合并记录不能证明独立复核 | F 历史交接、A 当前候选 | 12 月 11 日前在收到 F 实测后复核，并取得 B 对 A 的复核 | 每项有实际人、日期、版本、范围与有理由的结论 |
| 现有大量自动化与模拟视口；真人/实体设备证据不完整 | 12 月 1–2 日技术截图 | 12 月 12 日前参与一次真实任务观察 | 记录任务、动作、困难及是否需要改动，不捏造满意度 |
| 最新 PPT 是准备稿；尚无可用提交 URL | 30 页 PPT、14:00预算、素材清单 | 实际录制/提交前完成素材决定、排练和链接检查 | 视频≤15分钟且可播放；个人报告完整，上传后可重新打开 |

这组日期是本次拟定的学习/收尾建议，不是学校截止，也不是本人已确认的承诺。若回交条件改变，应记录真实调整理由。

## 录制与提交的剩余工作

- 真实照片在实际活动发生时拍摄并记录日期；当前十个相框不代表学校要求十张，不能补拍后倒填旧日期。
- 当前 PPT 主讲 1–22 页，预算 14:00，23–30 页隐藏。排练后记录实测时长，必要时调整讲法；本次不改变已确认的 PPT。
- 一个小组视频上传 MMUTube；用有课程访问权限的账号验证。各人报告填写同一 URL。
- 本人确认私人报告的真实经历和 PDP，检查姓名/学号/文件名，上传 Moodle，再下载打开并留回执。

## 当前状态

| 项目 | 状态 |
|---|---|
| 五部分事实、贡献提纲、截图/讲稿索引 | 已整理 |
| 私人 Word 反思 | 已修订草稿；待本人五处输入和整体确认 |
| 个人独立操作与复核 | 待实际完成或提供原有证据 |
| 真实照片、计时排练、最终录制 | 未由本记录证明完成 |
| MMUTube URL 与播放检查 | PENDING |
| Moodle 个人上传与回执 | PENDING |
