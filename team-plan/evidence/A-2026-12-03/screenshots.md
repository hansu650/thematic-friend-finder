# A 新版截图归档

2026-12-03 归档，采集日期分别为 12 月 1 日、12 月 2 日。29 张均逐字节复制原有标注版 PNG，没有重新生成或改写屏幕内容。完整原图、裁剪说明和原运行日志保留在本地源目录。

运行与采集均有 Codex 控制/自动化；本页不证明成员独立掌握、真人满意度或实体手机验收。Trello 截图保留拍摄当时 Doing/未勾选状态，不修改成 Done。Java 79 项包含原生 JUnit 的 8 项。终端图明确回显已保存日志，不另算新测试。

| 图号 | 采集日期/上海 | 内容 |
|---|---|---|
| [evidence-C01_trello_in_progress](./images/evidence-C01_trello_in_progress_framed.png) | 2026-12-01 22:06:20 | Current board before evidence/status reconciliation; A integration remains Doing; W6 remains pending; existing published deliverables are in Done. |
| [evidence-C02_a_role_and_ownership](./images/evidence-C02_a_role_and_ownership_framed.png) | 2026-12-01 22:11:39 | A task card as viewed on 1 December: owner, integration/release role and AI-assisted implementation disclosure; description last updated 14 November. |
| [evidence-C03_a_acceptance_checklist](./images/evidence-C03_a_acceptance_checklist_framed.png) | 2026-12-01 22:12:21 | A acceptance checklist viewed on 1 December: 1/4 checked; owner acceptance, peer review/reproduction and real Scrum/release evidence remain unchecked. |
| [evidence-C04_pr26_integration_recovery](./images/evidence-C04_pr26_integration_recovery_framed.png) | 2026-12-01 22:13:11 | Merged PR 26: actionable chat retry, full-event recovery, reconciliation preserving B PR25 and D PR21, and recorded automated verification; peer review is not claimed. |
| [evidence-C05_pr29_real_failure_and_fix](./images/evidence-C05_pr29_real_failure_and_fix_framed.png) | 2026-12-01 22:13:58 | Merged PR29 records a real packaged-candidate startup failure, its native-process exit-code cause, a regression that failed before the fix, and 10 passing candidate groups afterward. |
| [evidence-C06_pr29_regression_and_code](./images/evidence-C06_pr29_regression_and_code_framed.png) | 2026-12-01 22:14:54 | Actual PR29 diff: a fresh-process CAND-10 regression and capture of native Java output plus exit code before selecting the version line. |
| [evidence-C07_candidate_ci_summary](./images/evidence-C07_candidate_ci_summary_framed.png) | 2026-12-01 22:15:54 | Candidate source 85a03f9, CI run 55: verify, backup-windows and candidate-windows succeeded. GitHub also displays non-failing action-runtime warnings. |
| [evidence-C08_ci_java_79_tests](./images/evidence-C08_ci_java_79_tests_framed.png) | 2026-12-01 22:17:49 | Actual GitHub Actions log for candidate source: 79 Java tests, zero failures/errors/skipped, BUILD SUCCESS, finished 28 November 2026; captured on 1 December. |
| [evidence-C09_ci_candidate_10_groups](./images/evidence-C09_ci_candidate_10_groups_framed.png) | 2026-12-01 22:18:53 | Actual candidate-windows log: all 10 candidate groups passed, including source/JAR consistency, English launch, data protection, occupied-port rejection and fresh PowerShell handling. |
| [evidence-C10_candidate_identity](./images/evidence-C10_candidate_identity_framed.png) | 2026-12-01 22:20:15 | Versioned 28 November candidate handover: source commit, application tree, JAR/source/ZIP hashes and English runtime policy; explicitly prepared for team acceptance, not a frozen final release. |
| [evidence-C11_candidate_runtime_checks](./images/evidence-C11_candidate_runtime_checks_framed.png) | 2026-12-01 22:21:28 | Versioned candidate handover records RC-START, RC-DATA, RC-RESTART and RC-ISOLATION, with the controlled-test scope and independent-reproduction limitation stated explicitly. |
| [code-C01_match_controller](./images/code-C01_match_controller_framed.png) | 2026-12-02 | MatchController 权限检查代码；代码图本身不是运行通过证据。 |
| [code-C02_discovery_filter](./images/code-C02_discovery_filter_framed.png) | 2026-12-02 | DiscoveryController 恢复链接保留筛选条件。 |
| [code-C03_chat_retry](./images/code-C03_chat_retry_framed.png) | 2026-12-02 | 原生 Retry 按钮与同一逻辑发送对象。 |
| [code-C04_integration_permissions](./images/code-C04_integration_permissions_framed.png) | 2026-12-02 | 关闭会话后双方的权限断言。 |
| [code-I01_idea_maven_79](./images/code-I01_idea_maven_79_framed.png) | 2026-12-02 | IDEA Maven：79 项，0 failure/error/skip，12 个类；2026-12-02 08:31:59 +08:00 完成。 |
| [code-I02_idea_junit_8](./images/code-I02_idea_junit_8_framed.png) | 2026-12-02 | IDEA 原生 JUnit：8 项通过、exit 0；这是 79 项的子集。 |
| [code-T01_browser_checks](./images/code-T01_browser_checks_framed.png) | 2026-12-02 | 真实终端回显已保存结果：11 项 Retry 与另 5 项恢复检查；回显不是新执行。 |
| [code-T02_backup_restore](./images/code-T02_backup_restore_framed.png) | 2026-12-02 | 真实终端回显：备份脚本 6 PASS/1 个刻意 SKIP；另一次真实 H2 还原 4 PASS。 |
| [code-T03_candidate_archive](./images/code-T03_candidate_archive_framed.png) | 2026-12-02 | 真实终端回显：实际 ZIP 启动、18 条英文活动、重启及隔离数据 4 组通过。 |
| [product-S01_explore](./images/product-S01_explore_framed.png) | 2026-12-01 | 当前探索页；是页面截图，不是需求验证。 |
| [product-S03_discovery](./images/product-S03_discovery_framed.png) | 2026-12-01 | 当前共同兴趣与筛选页面。 |
| [product-S04_recipient_unread](./images/product-S04_recipient_unread_framed.png) | 2026-12-01 | 接收方账号实际显示未读状态。 |
| [product-S05_received_message](./images/product-S05_received_message_framed.png) | 2026-12-01 | 接收方打开同一条测试消息。 |
| [product-S06_delivery_unconfirmed](./images/product-S06_delivery_unconfirmed_framed.png) | 2026-12-01 | 受控丢失回执后显示 Delivery unconfirmed 与 Retry。 |
| [product-S07_retry_confirmed](./images/product-S07_retry_confirmed_framed.png) | 2026-12-01 | 相同 logical ID 重试得到确认；保存行数见原运行记录。 |
| [product-S08_events](./images/product-S08_events_framed.png) | 2026-12-01 | 当前活动页加载；不是参加真人活动的证据。 |
| [product-S09_safety](./images/product-S09_safety_framed.png) | 2026-12-01 | 安全页加载状态；完整权限结果另见 E #31。 |
| [product-S10_profile_unsaved_settled](./images/product-S10_profile_unsaved_settled_framed.png) | 2026-12-01 | 等待状态稳定后的未保存预览；替代较早 S02 画面。 |

## 原图、版本及运行依据

[候选与实际启动](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/team-plan/evidence/2026-11-28-candidate/README.md) · [#26 恢复](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/releases/2026-11-28-a-recovery.md) · [#31 安全验证](https://github.com/hansu650/thematic-friend-finder/blob/b51dd26c71573a2efd0e0e06a996b72df2f3a66d/code/thematic-friend/docs/progress/final/E_evidence_and_review.md) · [归档哈希](./artifact-manifest.json)

### evidence-C01_trello_in_progress

采集：2026-12-01 22:06:20（上海）。Current board before evidence/status reconciliation; A integration remains Doing; W6 remains pending; existing published deliverables are in Done.

![Current board before evidence/status reconciliation; A integration remains Doing; W6 remains pending; existing published deliverables are in Done.](./images/evidence-C01_trello_in_progress_framed.png)

[截图来源页面](https://trello.com/b/j4LiifAK/mingle-team-kanban)

### evidence-C02_a_role_and_ownership

采集：2026-12-01 22:11:39（上海）。A task card as viewed on 1 December: owner, integration/release role and AI-assisted implementation disclosure; description last updated 14 November.

![A task card as viewed on 1 December: owner, integration/release role and AI-assisted implementation disclosure; description last updated 14 November.](./images/evidence-C02_a_role_and_ownership_framed.png)

[截图来源页面](https://trello.com/c/YQhFPGKX/1-a-qin-tian-integration-release)

### evidence-C03_a_acceptance_checklist

采集：2026-12-01 22:12:21（上海）。A acceptance checklist viewed on 1 December: 1/4 checked; owner acceptance, peer review/reproduction and real Scrum/release evidence remain unchecked.

![A acceptance checklist viewed on 1 December: 1/4 checked; owner acceptance, peer review/reproduction and real Scrum/release evidence remain unchecked.](./images/evidence-C03_a_acceptance_checklist_framed.png)

[截图来源页面](https://trello.com/c/YQhFPGKX/1-a-qin-tian-integration-release)

### evidence-C04_pr26_integration_recovery

采集：2026-12-01 22:13:11（上海）。Merged PR 26: actionable chat retry, full-event recovery, reconciliation preserving B PR25 and D PR21, and recorded automated verification; peer review is not claimed.

![Merged PR 26: actionable chat retry, full-event recovery, reconciliation preserving B PR25 and D PR21, and recorded automated verification; peer review is not claimed.](./images/evidence-C04_pr26_integration_recovery_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/pull/26)

### evidence-C05_pr29_real_failure_and_fix

采集：2026-12-01 22:13:58（上海）。Merged PR29 records a real packaged-candidate startup failure, its native-process exit-code cause, a regression that failed before the fix, and 10 passing candidate groups afterward.

![Merged PR29 records a real packaged-candidate startup failure, its native-process exit-code cause, a regression that failed before the fix, and 10 passing candidate groups afterward.](./images/evidence-C05_pr29_real_failure_and_fix_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/pull/29)

### evidence-C06_pr29_regression_and_code

采集：2026-12-01 22:14:54（上海）。Actual PR29 diff: a fresh-process CAND-10 regression and capture of native Java output plus exit code before selecting the version line.

![Actual PR29 diff: a fresh-process CAND-10 regression and capture of native Java output plus exit code before selecting the version line.](./images/evidence-C06_pr29_regression_and_code_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/pull/29/changes)

### evidence-C07_candidate_ci_summary

采集：2026-12-01 22:15:54（上海）。Candidate source 85a03f9, CI run 55: verify, backup-windows and candidate-windows succeeded. GitHub also displays non-failing action-runtime warnings.

![Candidate source 85a03f9, CI run 55: verify, backup-windows and candidate-windows succeeded. GitHub also displays non-failing action-runtime warnings.](./images/evidence-C07_candidate_ci_summary_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/actions/runs/46146854821)

### evidence-C08_ci_java_79_tests

采集：2026-12-01 22:17:49（上海）。Actual GitHub Actions log for candidate source: 79 Java tests, zero failures/errors/skipped, BUILD SUCCESS, finished 28 November 2026; captured on 1 December.

![Actual GitHub Actions log for candidate source: 79 Java tests, zero failures/errors/skipped, BUILD SUCCESS, finished 28 November 2026; captured on 1 December.](./images/evidence-C08_ci_java_79_tests_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/actions/runs/46146854821/job/140984683776)

### evidence-C09_ci_candidate_10_groups

采集：2026-12-01 22:18:53（上海）。Actual candidate-windows log: all 10 candidate groups passed, including source/JAR consistency, English launch, data protection, occupied-port rejection and fresh PowerShell handling.

![Actual candidate-windows log: all 10 candidate groups passed, including source/JAR consistency, English launch, data protection, occupied-port rejection and fresh PowerShell handling.](./images/evidence-C09_ci_candidate_10_groups_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/actions/runs/46146854821/job/140984683698)

### evidence-C10_candidate_identity

采集：2026-12-01 22:20:15（上海）。Versioned 28 November candidate handover: source commit, application tree, JAR/source/ZIP hashes and English runtime policy; explicitly prepared for team acceptance, not a frozen final release.

![Versioned 28 November candidate handover: source commit, application tree, JAR/source/ZIP hashes and English runtime policy; explicitly prepared for team acceptance, not a frozen final release.](./images/evidence-C10_candidate_identity_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/blob/cbecc06548d90b30c41afbbad496ba18bb4ee922/team-plan/evidence/2026-11-28-candidate/README.md)

### evidence-C11_candidate_runtime_checks

采集：2026-12-01 22:21:28（上海）。Versioned candidate handover records RC-START, RC-DATA, RC-RESTART and RC-ISOLATION, with the controlled-test scope and independent-reproduction limitation stated explicitly.

![Versioned candidate handover records RC-START, RC-DATA, RC-RESTART and RC-ISOLATION, with the controlled-test scope and independent-reproduction limitation stated explicitly.](./images/evidence-C11_candidate_runtime_checks_framed.png)

[截图来源页面](https://github.com/hansu650/thematic-friend-finder/blob/cbecc06548d90b30c41afbbad496ba18bb4ee922/team-plan/evidence/2026-11-28-candidate/README.md)

### code-C01_match_controller

采集：2026-12-02（上海）。MatchController 权限检查代码；代码图本身不是运行通过证据。

![MatchController 权限检查代码；代码图本身不是运行通过证据。](./images/code-C01_match_controller_framed.png)

### code-C02_discovery_filter

采集：2026-12-02（上海）。DiscoveryController 恢复链接保留筛选条件。

![DiscoveryController 恢复链接保留筛选条件。](./images/code-C02_discovery_filter_framed.png)

### code-C03_chat_retry

采集：2026-12-02（上海）。原生 Retry 按钮与同一逻辑发送对象。

![原生 Retry 按钮与同一逻辑发送对象。](./images/code-C03_chat_retry_framed.png)

### code-C04_integration_permissions

采集：2026-12-02（上海）。关闭会话后双方的权限断言。

![关闭会话后双方的权限断言。](./images/code-C04_integration_permissions_framed.png)

### code-I01_idea_maven_79

采集：2026-12-02（上海）。IDEA Maven：79 项，0 failure/error/skip，12 个类；2026-12-02 08:31:59 +08:00 完成。

![IDEA Maven：79 项，0 failure/error/skip，12 个类；2026-12-02 08:31:59 +08:00 完成。](./images/code-I01_idea_maven_79_framed.png)

### code-I02_idea_junit_8

采集：2026-12-02（上海）。IDEA 原生 JUnit：8 项通过、exit 0；这是 79 项的子集。

![IDEA 原生 JUnit：8 项通过、exit 0；这是 79 项的子集。](./images/code-I02_idea_junit_8_framed.png)

### code-T01_browser_checks

采集：2026-12-02（上海）。真实终端回显已保存结果：11 项 Retry 与另 5 项恢复检查；回显不是新执行。

![真实终端回显已保存结果：11 项 Retry 与另 5 项恢复检查；回显不是新执行。](./images/code-T01_browser_checks_framed.png)

### code-T02_backup_restore

采集：2026-12-02（上海）。真实终端回显：备份脚本 6 PASS/1 个刻意 SKIP；另一次真实 H2 还原 4 PASS。

![真实终端回显：备份脚本 6 PASS/1 个刻意 SKIP；另一次真实 H2 还原 4 PASS。](./images/code-T02_backup_restore_framed.png)

### code-T03_candidate_archive

采集：2026-12-02（上海）。真实终端回显：实际 ZIP 启动、18 条英文活动、重启及隔离数据 4 组通过。

![真实终端回显：实际 ZIP 启动、18 条英文活动、重启及隔离数据 4 组通过。](./images/code-T03_candidate_archive_framed.png)

### product-S01_explore

采集：2026-12-01（上海）。当前探索页；是页面截图，不是需求验证。

![当前探索页；是页面截图，不是需求验证。](./images/product-S01_explore_framed.png)

### product-S03_discovery

采集：2026-12-01（上海）。当前共同兴趣与筛选页面。

![当前共同兴趣与筛选页面。](./images/product-S03_discovery_framed.png)

### product-S04_recipient_unread

采集：2026-12-01（上海）。接收方账号实际显示未读状态。

![接收方账号实际显示未读状态。](./images/product-S04_recipient_unread_framed.png)

### product-S05_received_message

采集：2026-12-01（上海）。接收方打开同一条测试消息。

![接收方打开同一条测试消息。](./images/product-S05_received_message_framed.png)

### product-S06_delivery_unconfirmed

采集：2026-12-01（上海）。受控丢失回执后显示 Delivery unconfirmed 与 Retry。

![受控丢失回执后显示 Delivery unconfirmed 与 Retry。](./images/product-S06_delivery_unconfirmed_framed.png)

### product-S07_retry_confirmed

采集：2026-12-01（上海）。相同 logical ID 重试得到确认；保存行数见原运行记录。

![相同 logical ID 重试得到确认；保存行数见原运行记录。](./images/product-S07_retry_confirmed_framed.png)

### product-S08_events

采集：2026-12-01（上海）。当前活动页加载；不是参加真人活动的证据。

![当前活动页加载；不是参加真人活动的证据。](./images/product-S08_events_framed.png)

### product-S09_safety

采集：2026-12-01（上海）。安全页加载状态；完整权限结果另见 E #31。

![安全页加载状态；完整权限结果另见 E #31。](./images/product-S09_safety_framed.png)

### product-S10_profile_unsaved_settled

采集：2026-12-01（上海）。等待状态稳定后的未保存预览；替代较早 S02 画面。

![等待状态稳定后的未保存预览；替代较早 S02 画面。](./images/product-S10_profile_unsaved_settled_framed.png)
