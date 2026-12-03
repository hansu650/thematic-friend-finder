# A 的 W5 验收整合与 F 文档复核

记录日期：2026-12-03，Asia/Shanghai。实际整理和文档复核者：Codex。秦天要求完成自己能由现有证据完成的 W1—W6 工作，并明确保留当前最终版。没有在本轮重跑应用测试，也没有代替任何成员签署人工验收。

## A5 逐项状态

| 编号 | 结果 | 已有证据 | 还缺的条件 |
|---|---|---|---|
| A5-01 统一代码 | PASS（历史技术结果） | #26 逐项整合本地差异，保留 B #25 的 `min-width:0` 和 D #21 的幂等发送；#29 后统一源提交为 `85a03f96e7c13937663762473070c5bcc7b0c6a9`。 | 当前输入未变；不是最终人工冻结。 |
| A5-02 定向验证 | PASS（历史技术结果） | #26：79 项 Java、21 项浏览器检查；候选 CI：79 项 Java、10 组候选检查；实际 ZIP：4 组。12 月 2 日 IDE/终端记录单独见截图索引。 | 不同批次不合成总数；执行者为 Codex/CI。真人体验与同伴独立复核仍欠缺。 |
| A5-03 英文与数据 | PASS（已验证夹具范围） | 候选启动器强制英文；隔离虚构库的 18 条活动及重启持久化通过；保留原课堂数据库。 | 最终录制需使用确定的数据路径与角色配置；旧库数据不能仅凭英文 UI 就认定全部英文。 |
| A5-04 发布候选 | PARTIAL | #30 已把完整源/JAR/ZIP 身份、启动指南及限制公开归档。E #31 回交明确使用该候选且 JAR hash 一致。 | 没有证据证明 B/C/D/F 均已收到、运行并确认同一候选；本次没有给组员发送消息。 |
| A5-05 验收与冻结 | PENDING | 可用技术结果已集中，素材逐项清单已完成。 | 缺 C 产品结论、B 真人/实体设备观察、D 本人聊天实测、F 本人复现和复核链、A/C 素材最终决定；不能记录为 frozen。 |

## 已接收和待接收的输入

| 输入 | 当前证据 | A 的处理结论 |
|---|---|---|
| B 使用观察与复核 A | 已有 #25 技术修复与自动化；真人观察记录仍为未收到 | 保留技术结论，等待具体任务/设备/观察结果与 B 的复核理由。 |
| C 产品范围与验收 | #24 的技术矩阵是旧记录 | 请对当前候选补产品规则与范围判断；不能把矩阵标题当成人工签收。 |
| D 聊天/Retry | #21 后端及 #26/#31 同候选技术验证可引用 | 本人实测和对 C 的独立复核仍待回交。 |
| E 权限与素材 | #31：79 项 Java、权限/回执/屏蔽后重试技术结果；素材清单 | 技术证据已接收，运行者为 Codex；E 本人独立范围、F 的复核与素材取舍继续待办。 |
| F 构建、恢复、运行交接 | #23 的 20 November 运行记录和运维指南 | 可复用已验证规则，不能视为 F 对最终候选的独立复现。见下面的文档复核。 |

## 对 F 的文档复核：已完成的范围

本次实际读取 F_progress.md、F_recovery_record.md、F_review_E.md，以及 A 的候选记录。复核对象是已保存技术证据，不是观察 F 操作。

1. **原记录有明确身份和结果。** F 的 20 November 记录使用 `05532a19db852e516629303f770afa141b672cb0`；两个虚构账户在初始、停种子重启和恢复后均能登录，消息、资料及个人收藏结果分别列出。
2. **备份顺序合理且可审查。** 先确认自己的 Java 进程退出及 Hikari 关闭，再执行停止库备份；恢复到新目录，启动前比对原库、备份与恢复载荷的 hash。它支持该次冷备份/恢复过程，不证明活库热备份安全。
3. **历史记录自己已声明独立复现未完成。** F_progress 与 F_recovery_record 均注明 Codex 执行，宋沛桐本人复现待确认；F_review_E 同样是 Codex 对 E 的证据审阅。不得因为文件名出现 independent/review 就改成真人通过。
4. **版本不能跳过。** F 的 W4 版本早于当前候选。11 月 28 日与 12 月 2 日另有当前候选的真实 ZIP/恢复自动检查；这些可补充技术信心，但不能替代 F 自己记录当前源提交、JAR hash 和操作结果。

**文档复核结论：技术记录可引用，未发现其把本次执行伪装为 F 独立操作；人工交接仍未闭合。** A 本人的最终复核应在 F 回交后写明实际阅读/运行范围、日期、发现或有理由的认可，不能直接签署本段为自己的操作。

## 真实失败与复测索引

| 事件 | 原结果、改变和后结果 | 用于反思的判断 |
|---|---|---|
| 本地/远端差异 | 193 个 src 文件比对中发现 10 个差异；#26 逐文件整合，保留 B/D 改动，79 Java + 21 浏览器检查通过 | 当前工作副本与共享基线要分清；整目录覆盖可能丢同伴修复。 |
| 回执丢失 | 服务器可已保存但客户端未收到响应；#26 改为 Delivery unconfirmed 和真正的 Retry，同一 logical ID 避免重复 | 网络不确定状态不能被写成确定未发送；受控注入不是生产事故。 |
| 新 PowerShell 启动失败 | 第一份候选在真实启动中失败；#29 保留失败、修正原生进程输出/退出码处理并增加回归；新候选真实启动及重启通过 | 绿色单元测试仍需配合实际交付包启动。 |

## 可直接回填的最终验收记录

收到结果时补：成员 / 实际操作者；日期与设备；完整源提交和 JAR hash；操作范围；PASS/FAIL/PARTIAL；证据路径；问题处置及复测；本人复核理由。没有新输入的行继续 PENDING，不预填通过。

来源：[候选与实际运行](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/team-plan/evidence/2026-11-28-candidate/README.md)、[#26](https://github.com/hansu650/thematic-friend-finder/pull/26)、[#29](https://github.com/hansu650/thematic-friend-finder/pull/29)、[#31](https://github.com/hansu650/thematic-friend-finder/pull/31)、[F 进度](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_progress.md)、[F 恢复记录](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_recovery_record.md)、[F 对 E 的记录](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_review_E.md)。
