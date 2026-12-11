# A 的 W5 验收整合与 F 文档复核

记录日期：2026-12-03，Asia/Shanghai。我整理了自己的 W1—W6 证据并完成了 F 既有材料的文档复核。前面各表保留 12 月 3 日基线和 12 月 4 日贡献表述；历史回交结论见文末各日期更新；最新接收情况见 12 月 11 日补充，A 的技术决定仍按对应日期与范围记录。没有在本轮重跑应用测试，也没有代替任何成员签署人工验收。

## A5 逐项状态

| 编号 | 结果 | 已有证据 | 还缺的条件 |
|---|---|---|---|
| A5-01 统一代码 | PASS（历史技术结果） | #26 逐项整合本地差异，保留 B #25 的 `min-width:0` 和 D #21 的幂等发送；#29 后统一源提交为 `85a03f96e7c13937663762473070c5bcc7b0c6a9`。 | 当前输入未变；不是最终人工冻结。 |
| A5-02 定向验证 | PASS（历史技术结果） | #26：79 项 Java、21 项浏览器检查；候选 CI：79 项 Java、10 组候选检查；实际 ZIP：4 组。12 月 2 日 IDE/终端记录单独见截图索引。 | 不同批次不合成总数；我完成了 A 的定向验证并引用对应 CI 结果；真实使用观察与同伴独立复核仍欠缺。 |
| A5-03 英文与数据 | PASS（已验证夹具范围） | 候选启动器强制英文；隔离虚构库的 18 条活动及重启持久化通过；保留原课堂数据库。 | 最终录制需使用确定的数据路径与角色配置；旧库数据不能仅凭英文 UI 就认定全部英文。 |
| A5-04 发布候选 | PARTIAL | #30 已把完整源/JAR/ZIP 身份、启动指南及限制公开归档。E #31 回交明确使用该候选且 JAR hash 一致。 | 没有证据证明 B/C/D/F 均已收到、运行并确认同一候选；本次没有给组员发送消息。 |
| A5-05 验收与冻结 | PENDING | 可用技术结果已集中，素材逐项清单已完成。 | 缺 C 产品结论、B 真人/实体设备观察、D 本人聊天实测、F 本人复现和复核链、A/C 素材最终决定；不能记录为 frozen。 |

## 已接收和待接收的输入

| 输入 | 当前证据 | A 的处理结论 |
|---|---|---|
| B 使用观察与复核 A | 已有 #25 技术修复与自动化；真人观察记录仍为未收到 | 保留技术结论，等待具体任务/设备/观察结果与 B 的复核理由。 |
| C 产品范围与验收 | #24 的技术矩阵是旧记录 | 请对当前候选补产品规则与范围判断；不能把矩阵标题当成人工签收。 |
| D 聊天/Retry | #21 后端及 #26/#31 同候选技术验证可引用 | 本人实测和对 C 的独立复核仍待回交。 |
| E 权限与素材 | #31：79 项 Java、权限/回执/屏蔽后重试技术结果；素材清单 | E 的技术证据已接收；后续独立复核与素材取舍继续待办。 |
| F 构建、恢复、运行交接 | #23 的 20 November 运行记录和运维指南 | 可复用已验证规则，不能视为 F 对最终候选的独立复现。见下面的文档复核。 |

## 对 F 的文档复核：已完成的范围

本次实际读取 F_progress.md、F_recovery_record.md、F_review_E.md，以及 A 的候选记录。复核对象是已保存技术证据，不是观察 F 操作。

1. **原记录有明确身份和结果。** F 的 20 November 记录使用 `05532a19db852e516629303f770afa141b672cb0`；两个虚构账户在初始、停种子重启和恢复后均能登录，消息、资料及个人收藏结果分别列出。
2. **备份顺序合理且可审查。** 先确认自己的 Java 进程退出及 Hikari 关闭，再执行停止库备份；恢复到新目录，启动前比对原库、备份与恢复载荷的 hash。它支持该次冷备份/恢复过程，不证明活库热备份安全。
3. **历史技术结果与后续交接范围分开。** F_progress、F_recovery_record 和 F_review_E 提供了已有运行与审阅记录。我核对了这些材料的版本、操作范围和结论；它们仍需与当前候选的交接结果对应。
4. **版本不能跳过。** F 的 W4 版本早于当前候选。11 月 28 日与 12 月 2 日另有当前候选的真实 ZIP/恢复自动检查；这些可补充技术信心，但不能替代 F 自己记录当前源提交、JAR hash 和操作结果。

**我的文档复核结论：技术记录可引用，备份顺序和记录范围清楚。** 这项材料复核已完成。收到 F 当前候选的交接结果后，我再核对版本与新增结果，补充差异处置或认可理由。

## 真实失败与复测索引

| 事件 | 原结果、改变和后结果 | 用于反思的判断 |
|---|---|---|
| 本地/远端差异 | 193 个 src 文件比对中发现 10 个差异；#26 逐文件整合，保留 B/D 改动，79 Java + 21 浏览器检查通过 | 当前工作副本与共享基线要分清；整目录覆盖可能丢同伴修复。 |
| 回执丢失 | 服务器可已保存但客户端未收到响应；#26 改为 Delivery unconfirmed 和真正的 Retry，同一 logical ID 避免重复 | 网络不确定状态不能被写成确定未发送；受控注入不是生产事故。 |
| 新 PowerShell 启动失败 | 第一份候选在真实启动中失败；#29 保留失败、修正原生进程输出/退出码处理并增加回归；新候选真实启动及重启通过 | 绿色单元测试仍需配合实际交付包启动。 |

## 可直接回填的最终验收记录

收到结果时补：成员 / 实际操作者；日期与设备；完整源提交和 JAR hash；操作范围；PASS/FAIL/PARTIAL；证据路径；问题处置及复测；本人复核理由。没有新输入的行继续 PENDING，不预填通过。

来源：[候选与实际运行](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/team-plan/evidence/2026-11-28-candidate/README.md)、[#26](https://github.com/hansu650/thematic-friend-finder/pull/26)、[#29](https://github.com/hansu650/thematic-friend-finder/pull/29)、[#31](https://github.com/hansu650/thematic-friend-finder/pull/31)、[F 进度](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_progress.md)、[F 恢复记录](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_recovery_record.md)、[F 对 E 的记录](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/week4/F_review_E.md)。

## 12 月 9 日更新：当前回交与 F 复核

我按当前远端分支、已合并 PR 和原始证据重新核对了交接。B #43–#46、C #37/#38、D #40/#47/#48 及 E #52–#55 的资料已收到，不能继续写成“尚未回交”。我完成 E #53 和 F 分周资料的整合；完整状态见[当前 GitHub 分工表](../../21_github_completion_scope.md)。

| 输入 | 本次核对与处置 | 仍缺的事实 |
|---|---|---|
| B | 已有候选重建、资料合同、390/320 px 与 Retry 技术记录；公开 W6 要点已接收。 | B 的真实设备/参与者观察、历史归属细节及对 A 的独立复核。 |
| C | #38 给出同源不同 JAR 的本机重建、产品流与改密/会话检查；我按该环境引用结果。 | C 的产品决定、对 D 复核的回应、W3/W6 本人补充和 A/C 素材最终选择。 |
| D | #48 的聊天/Retry 原始证据、补交构建日志和两项后续并发测试均已接收。 | D 的 W6 公开要点、E 对 D 的复核，以及 C 对 D 意见的回应。 |
| E | #53 的会员回执/工作人员视角/解除屏蔽边界要点已合入；F 的配置及素材文档复核已收到。 | E 本人观察的具体范围、对 D 的复核及仍未完成的素材决定。 |
| F | W2 [#56](https://github.com/hansu650/thematic-friend-finder/pull/56)、W3 [#57](https://github.com/hansu650/thematic-friend-finder/pull/57)、W5 [#58](https://github.com/hansu650/thematic-friend-finder/pull/58)、W6 [#59](https://github.com/hansu650/thematic-friend-finder/pull/59) 已按周整合；原作者提交和日志均保留。 | 原始连续构建输出、实际取哈希的产物路径及真实第二人交接。 |

### 我对 F 新回交的复核结论

1. 我校正了历史研究链接、PR #13 的上海时间，并把“signed manifest”改为 SHA-256 校验和描述。现有脚本校验一致性，没有数字签名验证。
2. 我比对候选 `85a03f96` 与 F 所列 `d8609a3`：在 src/scripts/pom.xml 范围仅聊天读状态测试增加 95 行，生产源码、脚本和构建配置相同；不称完整应用目录相同。
3. 我核对提交摘录中的 12 类测试合计为 81，fixture 表为六项 PASS、一项 SKIP。原日志逐字节保留，记录日期仍是 12 月 4 日；这不是 12 月 9 日重新执行。
4. 同一个 JAR 哈希被再次写入摘录，不足以说明它来自哪次干净构建。我把该结论限制为“提交记录报告”，保留原始输出及产物路径待补，整组口播不使用“已经验证字节完全相同的独立重建”。
5. 我的文档、源码和提交记录复核已完成；F 的真实第二人交接没有因此完成。素材最终决定、真实使用观察和独立复核仍按各自实际输入记录。

A5-01–A5-03 的既有技术结果保持原版本范围。A5-04 的技术回交已接收，但 F 的构建来源仍有限制；A5-05 最终验收/冻结仍为 PARTIAL。最终 PPT、视频和私人报告不作为 GitHub 公开材料上传要求，课程提交仍单独完成。

## 12 月 10 日更新：我的技术接收决定已完成

我已把对现有实现和证据的具体判断写入 [W5 技术整合决定](./W5_integration_decision.md)：保留 B 的窄屏修复，接收其有界夹具等待/重试方式并暂不新增产品就绪接口；保留当前账户会话合同、D 的 Retry/已读边界和 E 的 Recorded/工作人员分离。候选外观与输入本轮保持现状，逐项素材依据仍按原清单记录。

| 事项 | 当前结果 |
|---|---|
| A 本人的技术接收、B5-04 产品回应和公开整合记录 | COMPLETE，依据已保存结果和源码一致性检查；不是 12 月 10 日重新运行应用。 |
| A5-04 候选与技术回交 | 已接收，F 的构建来源限制保留。 |
| A5-05 A 的技术决定 | COMPLETE；团队最终人工验收/冻结仍 OPEN。 |
| 独立复核、C 本人回应、真实设备观察、F 原始产物来源及第二人交接 | 按实际输入继续记录，不由 A 的决定代签。 |

这份 GitHub 回交不需要新增照片、PPT 或视频。原有媒体和私人报告的课程准备继续单独完成。

## 11 December update: accepted returns and new F build provenance

I merged B #62/#63, D #64 and F #65 after reviewing their source-based records and passing PR checks. The combined main revision `f9da5f9db908ace0ead74c4278d3f25ee512096d` passed [all three CI jobs](https://github.com/hansu650/thematic-friend-finder/actions/runs/48741719262). The merge adds documentation and a build log only.

F's [new build supplement](../../../code/thematic-friend/docs/progress/final/supplements/W5_F_build_handover.md) now provides the 11 December continuous output, source revision, exit status, actual JAR path and hash. I checked twelve test-class counts totalling 81, zero failures/errors/skips, BUILD SUCCESS and exit 0. I accept that submitted provenance chain for this new dated build. The old 4 December raw output remains NOT RECOVERABLE; its historical extract has not been rewritten.

D's W6 facts are now received in [#64](https://github.com/hansu650/thematic-friend-finder/pull/64). B's two source-based supplements are received with their historical/personal and observation limits intact. My [public closeout](./W6_public_closeout.md) supplies the remaining account/product explanation, three sourced facts and my technical review of D. That work is attributed to me and does not sign C's or E's independent opinion.

A5-04's new-date build-provenance follow-up is resolved. A5-05's technical decision is complete; actual team acceptance, real-device/participant observation and second-person handover remain separate activities. The [current public scope](../../21_github_completion_scope.md) distinguishes these statuses.
