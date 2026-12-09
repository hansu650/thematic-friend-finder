# E 邬卓达证据与复核记录

整理日期为 2026 年 11 月 30 日，时区为 Asia/Shanghai。本文沿用一份记录保存历史核对和 W5 增补。

本轮操作者为 Codex，依据邬卓达的任务要求、旧聊天、已提交源码和实际运行结果整理。历史中的用户参与与自动执行在下文分别说明。个人投入小时数尚无记录。F 的独立复核、A/C 的素材决定与产品验收均待实际完成。

## W2 本人补充与界面证据

邬卓达于 2026 年 12 月 5 日（Asia/Shanghai）回顾确认，早期调研参考了 Blued、Soul 和 the L 的举报机制，并说明部分代码由 Codex 协助。具体代码分工未逐项确认。

- [聊天内选择举报原因](./images/E_W2_report_reason.jpg) 显示举报分类，并提供勾选拉黑和折叠对话的选项。画面可见 Soul 标识。
- [详细举报表单](./images/E_W2_report_details.jpg) 显示举报分类、最多 200 字的补充说明和最多 4 张取证图片的上传入口。该画面未显示可单独识别应用的标识。

- [列表式举报原因](./images/E_W2_report_categories.jpg) 显示欺诈、肖像侵权、人身攻击、广告骚扰、网络暴力和其他原因等可选项。画面未显示可确认的应用标识。

三张图由 E 补充提供，记录的是举报界面和可见选项。截图未标注拍摄日期，也未记录实际提交或处理结果。Blued 和 the L 的参考情况来自本人陈述，目前没有可分别确认归属的截图。

## W2 和教学 W3 历史核对

| 教学周与实际日期 | 原始证据 | 已找回的参与和结果 | 范围与限制 |
|---|---|---|---|
| 教学 W2，11 月 6 日 | [PR #2](https://github.com/hansu650/thematic-friend-finder/pull/2)，原分支 w1/e-research | 已有屏蔽与举报调研，注明 Codex 辅助、读取官方帮助页面。 | E 于 12 月 5 日回顾确认，调研参考了 Blued、Soul 和 the L 的举报机制，部分代码由 Codex 协助。截图范围及来源见下文。旧聊天中 C 的注册资料调研不归入 E。 |
| 教学 W3，11 月 13 日，原分支名仍为 W2 | [PR #14](https://github.com/hansu650/thematic-friend-finder/pull/14)，w2/e-safety；[当周记录](https://github.com/hansu650/thematic-friend-finder/blob/85a03f96e7c13937663762473070c5bcc7b0c6a9/code/thematic-friend/docs/progress/week2/E_progress.md) | 11:37 提出 E 任务；13:18 询问交付内容；13:19 询问 PR 操作；13:26 回传推送结果；13:28 回传 PR 信息；14:01 提供五张功能图片；14:14 询问窄屏截图；14:18 提供窄屏图片和采集说明。 | 用户参与了范围核对、提交过程反馈和证据补充。代码实现、54 项自动测试和提交有 Codex 执行记录。窄屏材料采用 DevTools 自动化模拟，390 × 844 CSS px、DPR 2；真实手机检查未记录。 |
| 教学 W4，11 月 17 日 | [PR #20](https://github.com/hansu650/thematic-friend-finder/pull/20)，[W4 测试记录](https://github.com/hansu650/thematic-friend-finder/blob/85a03f96e7c13937663762473070c5bcc7b0c6a9/code/thematic-friend/docs/progress/week4/E_test_record.md) | 用户要求完成任务并继续推送、创建 PR 和更新 Trello；浏览器窗口受阻时配合恢复窗口。Codex 完成修复、测试、提交和卡片更新。 | 47 项继承检查通过，旧回执断言失败得到复现，修复后 70 项通过。320 px 键盘检查为自动化。PR #20 已于 11 月 20 日合并。 |

历史核对依据来自同工作区旧聊天和本聊天。旧聊天在 11 月 13 日转入 E 的任务。上述消息时间均为上海时间。完整聊天包含其他课程与成员内容，本记录只摘录与 E 相关的事实。

可解释的一项决定是将已处理举报的会员回执改成 Recorded／已记录。工作人员详情记录处理结果和内部备注，会员回执确认已保存。W4 的失败与复测记录支持这个取舍。这个解释在本次整理时回顾形成，当时由本人提出该方案的记录尚未发现。

## W3 补充 · 举报审核与会员回执设计复核

2026 年 12 月 5 日（Asia/Shanghai），Codex 在 `85e4144c92667c1e9e43caf5176f39c2f849fc20` 进行静态复核。11 月 13 日 E 的历史参与和原分支与教学周的对应见上表及 [PR #14](https://github.com/hansu650/thematic-friend-finder/pull/14)。本轮源码复核与当时的工作日期分别记录。

| 设计问题 | 本轮检查与观察 | 已有验证与范围 |
| --- | --- | --- |
| 谁可以查看回执 | [SafetyService](../../../src/main/java/com/example/thematicfriend/safety/SafetyService.java) 按当前成员 ID 查询本人举报。[会员模板](../../../src/main/resources/templates/safety.html) 显示举报原因、本人填写的详情和 Recorded。 | [现有回归测试](../../../src/test/java/com/example/thematicfriend/ReportPermissionRegressionTests.java) 检查登录、不同账号可见范围及处理前后回执。[W5 实测](./logs/E_W5_browser_retest.json) 使用虚构账号。 |
| 谁可以处理举报 | [审核控制器](../../../src/main/java/com/example/thematicfriend/safety/ReportReviewController.java) 拒绝 PENDING 和过长备注，只允许仍处于 PENDING 的举报完成状态转换。[工作人员模板](../../../src/main/resources/templates/report-review.html) 显示内部备注。 | 现有回归测试覆盖普通用户访问、无效审核请求及并发处理。W5 记录中的工作人员角色来自测试夹具。 |

设计复核结论是保留固定的 Recorded 回执。将工作人员处置状态公开能提供更多进度，但会扩大内部工作流的可见范围。固定回执足以确认举报已保存；处理状态和内部备注留在工作人员界面。[PR #20](https://github.com/hansu650/thematic-friend-finder/pull/20) 及下文 W5 复测提供对照。Codex 本轮核对源码和现有断言后保留设计，未重跑应用。E 回顾确认当时亲自查看了会员回执。具体显示内容、操作步骤和版本未记录。

可供演示的事实源自下文 W5 权限矩阵及其截图和日志。

- A member sees their own report receipt as Recorded before and after staff review.
- The staff detail page shows the internal note. The member receipt omits it.
- In the W5 fixture, an unrelated ordinary member could see neither that receipt nor the staff review page.

上述验证覆盖课程原型和所用夹具，实际运营审核流程尚未覆盖。

## W5 候选与执行环境

| 项目 | 实际记录 |
|---|---|
| A 发布的候选源码 | 85a03f96e7c13937663762473070c5bcc7b0c6a9 |
| 应用树 | 72fd3fcef18b27dffe599b228f5f6e6a471364cc |
| 候选来源 | [A 的候选记录](https://github.com/hansu650/thematic-friend-finder/blob/cbecc06548d90b30c41afbbad496ba18bb4ee922/team-plan/evidence/2026-11-28-candidate/README.md) |
| 本地来源核验 | GitHub 指定提交源码归档。529 个受版本控制的应用文件与发布记录中的应用树逐个核对；mvnw.cmd 按仓库声明的行尾规则核对。详见 [来源校验](./logs/E_W5_source_integrity.json)。 |
| 本次 JAR | 从候选源码本地重新构建，SHA-256 为 FBFAC88545ABF1B56B44F9249D8EF2E45D0E0CB50B3CCD19DBBC355DDC365273，与 A 公布值一致。 |
| 构建环境 | Windows 11；Temurin Java 21.0.13+9；Maven Wrapper 3.10.0；复用已存在的依赖缓存，offline package。 |
| 构建结果 | 11 月 30 日 17:16 完成。79 项测试、0 失败、0 错误、0 跳过，退出码 0。 |
| 浏览器环境 | 本机 Edge 158.0.4370.45、Playwright；无头浏览器，320 × 800 CSS px，reduced motion。设备为桌面浏览器模拟。 |
| 浏览器运行 | 11 月 30 日 17:22:40 至 17:22:54，profile 为 demo，English 强制开启，绑定 127.0.0.1，端口 58269。 |
| 数据与角色 | 新建虚构 H2 数据库，路径相对于应用目录为 .local/w5-e-evidence/browser-local-vxKSO1/fictional-db。仅在该夹具中配置现有虚构成员 ID 1 为 STAFF，其余三位虚构成员为普通用户。A/C 对真实演示账户的最终角色确认待完成。 |
| 凭据及清理 | 每次运行临时生成密码，只存在于运行进程中。测试服务已停止。数据库和原始服务器日志留在本地，回交目录只包含适合共享的结果。 |

首次沙箱构建在 Java 测试代理的本机管道上被拒绝，未得到完整结果。隔离源码保持原样，在沙箱外重跑后通过。首次浏览器检查的最后一个数据库断言将 API 对收件人隐藏的重试标识与底层字段比较，发生误判。修正后核对全部消息 ID／正文、发送方重试标识与行数，复测通过。首次结果和后续结果分别保留。见 [构建摘要](./logs/E_W5_build_summary.log)、[首次浏览器结果](./logs/E_W5_browser_initial.json) 和 [浏览器复测](./logs/E_W5_browser_retest.json)。

## W5 检查与权限矩阵

以下 PASS 均指 Codex 在上述候选和夹具中的技术检查。本人独立体验及其他成员的复核按后文实际状态记录。

| 编号 | 范围与预期 | 实际结果和证据 | 状态与限制 |
|---|---|---|---|
| E5-01 | 匿名用户需登录；普通账户不能读写工作人员页面；指定 STAFF 可以处理测试举报。 | 匿名 GET 为 302，跳转 /login。举报人、被举报人和无关成员对列表、详情、带有效 CSRF 的处理 POST 均为 403。虚构 STAFF 表单登录后列表为 200，处理后为 302，详情为 REVIEWED。普通账户的拒绝操作未改变待处理记录。 | PASS。角色只配置在新建虚构夹具；最终团队演示配置待 A/C 确认。 |
| E5-02 | 举报人看到自己的回执，其他普通用户看不到，回执不含内部备注。 | 举报人回执数为 1，另两位为 0。处理前后均显示 Recorded。备注只在 STAFF 详情显示。见 [会员回执](./images/E_W5_receipt.png) 与 [工作人员详情](./images/E_W5_staff.png)。 | PASS。内容全部为虚构样例。 |
| E5-03 | 屏蔽和解除屏蔽后旧会话保持关闭，同一个重试标识也不能绕过权限。 | 先发送并重试相同标识，均为 200 且返回相同服务器消息 ID。屏蔽后及解除后，双方的读取、历史、同标识发送、已读确认、会话页和匹配页全部为 403。停止服务器后离线核对 3 条消息，ID／正文未变，发送方标识未变，目标重试消息只保留 1 条。见 [运行结果](./logs/E_W5_browser_retest.json) 和 [解除屏蔽后的反馈](./images/E_W5_unblock.png)。 | PASS。显式结束和反向屏蔽的通用访问规则由本轮重跑的 AIntegrationTests 覆盖；相同标识的浏览器复测覆盖本表所述屏蔽方向。 |
| E5-04 | 缺陷有版本和处理人；素材处置能逐项验证。 | 本轮技术检查未复现新的应用缺陷。素材来源、字体内置声明和实际请求已建立清单，尚缺 A/C 的保留／替换决定与执行结果。 | PARTIAL。后面的素材表是待决定建议。 |
| E5-05 | 把伦理与资源成本联系到真实设计，并写出限制。 | 已将隐私、联系控制、资源请求、维护成本与官方来源对应。见伦理与可持续性章节。 | PASS 为资料核查及设计分析。本人来源阅读和最终产品判断待记录。 |

浏览器复测包含 39 条运行记录和 5 个页面的素材请求核对。它们是过程记录数量。测试覆盖范围由上表和 JSON 中的逐项结果确定。键盘截图见 [举报表单](./images/E_W5_keyboard.png)。完整应用 Maven 套件包含真实登录权限回归、并发审核、逻辑发送和历史／已读检查。

## 缺陷与复核收口

| 编号 | 已观察事实与版本 | 处理人和下一步 | 复测与当前状态 |
|---|---|---|---|
| E-W4-DEF-01 | 旧回执在处理完成后仍称 pending review；修复包含在候选 85a03f96 中。 | E 的历史增量，A 已整合。 | 本轮真实登录和处理流程再次验证会员只看到 Recorded。CLOSED 于本轮技术范围。 |
| E5-ENV-01 | 首次沙箱构建的 Java attach 管道被拒绝，构建无完整结论。 | Codex 保留原始日志，以相同源码离线重跑。 | 79 项通过，构建退出 0。环境问题已恢复。 |
| E5-HARNESS-01 | 首次浏览器断言比较了收件人不可见的重试标识，导致测试脚本误判。 | Codex 修正比较对象，保留首次 JSON。 | 同一 JAR 复测退出 0；消息行数、ID、正文和发送方标识得到核对。 |
| E5-MATERIAL-01 | 实际加载的多组品牌素材与字体尚无 Mingle 专用使用依据。部分字体内置声明包含明确的用途或分发限制。 | A/C 按下一节逐项取得依据、选择替换或省略。 | OPEN。目前没有声称已经删除、替换或获得授权。 |
| E5-D-LIMIT-01 | chat.js 没有请求超时；发送中的状态在原 fetch settle 后才恢复。无限等待原响应时的编辑器恢复尚未在本轮模拟。 | D/A 判断是否增加有限超时及相应验证。 | NOT COVERED。代码审阅得到的限制，尚未复现为运行缺陷。 |

### D 的逻辑发送与联系边界复核

本轮实际看过 ChatService、Message、ChatController、conversation.html、chat.js，以及七项 ChatSendIdempotencyTests。服务端先检查当前联系权限，再查旧发送标识，并在持锁后再次刷新检查。重复标识复用原行，修改正文返回冲突。发送方和会话构成标识的作用域，旧的空标识记录仍有支持路径。

本轮七项逻辑发送测试和相关集成测试已在 79 项套件中执行。新增浏览器核查复用了已保存的显式标识，并确认屏蔽、解除后依然拒绝重试。该结果支持复用标识不能恢复已关闭联系这一判断。

11 月 30 日，E 在本聊天对该场景给出自己的判断，原话为“拒绝，因为会做出标记。避免进行无意义的申请”。可将其理解为屏蔽后应拒绝继续操作。结合代码和本轮结果，技术说明是当前联系权限已经失效，旧发送标识不能恢复权限，拒绝重试时原消息仍保留。

运行操作者为 Codex。上述场景判断来自 E 本人的回答。E 于 2026 年 12 月 5 日（Asia/Shanghai）确认，亲自看过屏蔽、解除屏蔽或旧会话重试的相关流程。具体查看了哪些环节、是否亲自操作、使用版本和实际观察结果尚未记录。候选中的 F_review_E.md 明确记载 Codex 检查和独立人工复核尚待完成，不能据其文件名认定 F 已经评审。

## 素材与来源处置

下表路径均相对于 code/thematic-friend/src/main/resources/static。核查时间为 2026 年 11 月 30 日。来源 URL 来自随候选提交的 sources.json。实际请求来自本轮浏览器的首页、隐私、匹配、活动列表和活动详情。未观察到请求只说明这次访问范围。

字体声明从候选内的字体 name 表读取。对品牌站点条款的核对没有找到适用于 Mingle 的逐文件分发授权。下表保留待确认点和具体建议，A/C 的决定与改动后复查仍为 PENDING。完整文件校验清单见 [素材索引](./logs/E_W5_asset_inventory.json)。

### 品牌站点素材与活动字体

| 文件 | 用途及本轮请求 | 原始来源 | 已核对依据和缺口 | 提交 A/C 的具体建议 | 决定与落实 |
|---|---|---|---|---|---|
| images/reference-sites/hinge-fountain.jpg | 首页 shared hobby 编辑区；已请求 200 | [来源](https://images.hinge.co/b778181b28d16fe26306a1dcd4b0a97d8b7d1026-3375x2250.jpg?w=1920&q=75&auto=format) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议替换为自有或许可明确的照片；保留需补该文件适用依据 | PENDING |
| images/reference-sites/feeld-hero.mp4 | 首页循环视频；已请求 206 | [来源](https://res.cloudinary.com/feeld-web/video/upload/c_fill,q_80,ar_16:9/v1787064039/hero-16x9-small.av1_cju2bz.mp4) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议替换为自制或许可明确的首屏媒体；也可由 A 先取得相应授权 | PENDING |
| images/reference-sites/feeld-poster.jpg | 首页视频封面；已请求 200 | [来源](https://res.cloudinary.com/feeld-web/video/upload/so_0,w_1600,q_85/v1787064039/hero-16x9-small.av1_cju2bz.jpg) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议替换为自制或许可明确的首屏媒体；也可由 A 先取得相应授权 | PENDING |
| images/reference-sites/meetup-autumn.webp | 首页活动入口；已请求 200 | [来源](https://secure.meetupstatic.com/photos/event/2/2/2/9/highres_537008745.webp?w=640) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议替换为自有或许可明确的照片；保留需补该文件适用依据 | PENDING |
| images/reference-sites/meetup-group.jpeg | 存档文件，本轮未见运行引用；本轮未请求 | [来源](https://secure.meetupstatic.com/photos/event/6/8/8/7/event_530006759.jpeg?w=128) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议从最终分发排除；若实际需要使用，先补适用依据 | PENDING |
| images/reference-sites/calendar.webp | 发现／活动详情日期或目标图标；已请求 200 | [来源](https://secure.meetupstatic.com/next/images/complex-icons/branded/calendar.webp?w=32) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议换用项目已有许可清楚的自有图标，并复查尺寸和可读性 | PENDING |
| images/reference-sites/location.webp | 活动详情地点图标；已请求 200 | [来源](https://secure.meetupstatic.com/next/images/complex-icons/branded/pin.webp?w=32) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议换用项目已有许可清楚的自有图标，并复查尺寸和可读性 | PENDING |
| images/reference-sites/bumble-card-1.jpg | 首页找人入口；已请求 200 | [来源](https://bumble.com/_next/image/?url=%2Fbumble-brand-assets%2Fhero%2Fanimation-card-1.jpg&w=1600&q=75) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议替换为自有或许可明确的照片；保留需补该文件适用依据 | PENDING |
| images/reference-sites/bumble-card-2.jpg | 存档文件，本轮未见运行引用；本轮未请求 | [来源](https://bumble.com/_next/image/?url=%2Fbumble-brand-assets%2Fhero%2Fanimation-card-2.jpg&w=1600&q=75) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议从最终分发排除；若实际需要使用，先补适用依据 | PENDING |
| images/reference-sites/bumble-card-3.jpg | 存档文件，本轮未见运行引用；本轮未请求 | [来源](https://bumble.com/_next/image/?url=%2Fbumble-brand-assets%2Fhero%2Fanimation-card-3.jpg&w=1600&q=75) | 来源站点及清单已核对；本轮未找到该文件供 Mingle 展示／分发的授权依据 | 建议从最终分发排除；若实际需要使用，先补适用依据 | PENDING |
| images/reference-sites/fonts/NeuSans-Regular.woff2 | 正文与卡片 400；已请求 200 | [来源](https://www.meetup.com/_next/static/media/NeuSans-Regular.1ca3b39b.woff2) | 内置许可字段为空；来源站点条款不提供本项目逐文件许可 | A 补许可证及适用用途；无法补齐则换系统字体或许可明确的字体 | PENDING |
| images/reference-sites/fonts/NeuSans-Medium.woff2 | 正文／按钮 500–600；已请求 200 | [来源](https://www.meetup.com/_next/static/media/NeuSans-Medium.7b11edcf.woff2) | 内置许可字段为空；来源站点条款不提供本项目逐文件许可 | A 补许可证及适用用途；无法补齐则换系统字体或许可明确的字体 | PENDING |
| images/reference-sites/fonts/NeuSans-Bold.woff2 | 标题 700–900；已请求 200 | [来源](https://www.meetup.com/_next/static/media/NeuSans-Bold.5c45f750.woff2) | 内置许可字段为空；来源站点条款不提供本项目逐文件许可 | A 补许可证及适用用途；无法补齐则换系统字体或许可明确的字体 | PENDING |
| images/reference-sites/fonts/BumbleSans-Medium.woff2 | 公共导航与品牌字；已请求 200 | [来源](https://bumble.com/bumble-brand-assets/fonts/BumbleSans/BumbleSans-Medium.woff2) | 内置声明限于 Bumble 品牌用途；本轮未获 Mingle 适用许可 | 建议替换，或由 A 提供覆盖本项目的授权；复查导航宽度 | PENDING |
| images/reference-sites/fonts/TiemposHeadline-Regular.woff | 首页编辑区与隐私说明标题；已请求 200 | [来源](https://hinge.co/_next/static/media/TiemposHeadline-Regular.2bc7d7e5.woff) | 内置声明指向 Klim 许可；项目未附相应使用凭证 | A 补适用的 webfont 许可，或替换后复查标题 | PENDING |
| images/reference-sites/fonts/TiemposHeadline-Semibold.woff | 匹配页等较粗标题；已请求 200 | [来源](https://hinge.co/_next/static/media/TiemposHeadline-Semibold.14cc36ce.woff) | 内置声明指向 Klim 许可；项目未附相应使用凭证 | A 补适用的 webfont 许可，或替换后复查标题 | PENDING |
| images/reference-sites/fonts/ModernEra-Regular.woff2 | 编辑区正文；已请求 200 | [来源](https://hinge.co/_next/static/media/ModernEra-Regular.d00b9e32.woff2) | 内置字段指向 OMSE EULA；项目未附相应使用凭证 | A 补适用许可，或替换后复查正文 | PENDING |
| images/reference-sites/fonts/FeeldEdge-Regular.woff | 首页大标题；已请求 200 | [来源](https://feeld.co/fonts/FEELDEDGE-RegularRounded.woff) | 内置声明限制公共服务器存储和分发；未取得本项目额外许可 | 建议替换，或取得覆盖服务器与分发用途的许可；复查首屏换行 | PENDING |
| images/reference-sites/fonts/Diatype-Regular.woff2 | 首页操作与文字；已请求 200 | [来源](https://feeld.co/fonts/ABCDiatype-Regular.woff2) | 内置声明限制公共服务器存储和分发；未取得本项目额外许可 | 建议替换，或取得覆盖服务器与分发用途的许可；复查首屏换行 | PENDING |
| images/reference-sites/fonts/FeeldEdge-Semibold.woff | 首页大标题末行；已请求 200 | [来源](https://feeld.co/fonts/FEELDEdge-SemiBoldRounded.woff) | 内置声明限制公共服务器存储和分发；未取得本项目额外许可 | 建议替换，或取得覆盖服务器与分发用途的许可；复查首屏换行 | PENDING |

十个活动字体均在本轮页面访问中有实际请求。fonts/reference 下还存放十个同名字体副本，逐文件 SHA-256 与上表活动字体相同，本轮没有请求这些副本。它们也应按对应许可结论决定是否纳入分发。上表文件在候选中均仍存在，建议尚未实施。

本轮查阅的站点条款分别说明了站点内容的权利及有限访问用途，未找到赋予本项目逐文件分发的授权。适用地区、例外及具体使用还应由 A/C 结合学校要求确认。[Bumble 条款](https://bumble.com/en/terms)、[Feeld 条款](https://feeld.co/about/terms)、[Hinge 条款](https://hinge.co/terms)、[Meetup 条款](https://help.meetup.com/hc/en-us/articles/360027447252-Terms-of-Service)

### 库存照片

以下 28 个头像和 18 张活动照片均有清单中的来源 URL 和字节／SHA-256 核对。用途由 ReferencePhotos／EventPhotos 映射核对。本轮没有逐一打开所有照片页面核验摄影者和额外权利。每项建议均为补充该照片页面和许可记录后再由 A/C 决定保留，无法确认时使用自有图片或头像缩写。每项决定与落实为 PENDING。

本轮核对了 Unsplash 通用许可允许的使用范围及其条件。该页面不能单独验证每个清单项目的来源身份、所需额外许可或肖像使用范围。[Unsplash License](https://unsplash.com/license)

| 文件 | 用途 | 原始下载来源 | 已核对依据 | 未确认项与建议 | A/C 决定 |
|---|---|---|---|---|---|
| images/demo-portraits/portrait-01.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-02.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-03.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-04.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-05.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-06.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-07.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-08.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-09.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-10.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-11.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1544005313-94ddf0286df2?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-12.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-13.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-14.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1519345182560-3f2917c472ef?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-15.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-16.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-17.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-18.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1531384441138-2736e62e0919?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-19.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-20.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-21.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1517365830460-955ce3ccd263?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-22.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1552058544-f2b08422138a?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-23.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-24.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1507591064344-4c6ce005b128?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-25.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-26.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-27.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1546961329-78bef0414d7c?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/demo-portraits/portrait-28.jpg | 虚构演示账号头像 | [来源](https://images.unsplash.com/photo-1504257432389-52343af06ae3?fm=jpg&fit=crop&w=900&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/coffee-table.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1442512595331-e89e73853f31?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/city-walk.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1519501025264-65ba15a82390?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/photo-walk.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1452587925148-ce544e77e70d?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/book-club.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1481627834876-b7833e8f5570?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/live-music.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1506157786151-b8491531f063?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/trail.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1551632811-561732d1e306?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/board-games.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/food-table.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1511795409834-ef04bbd61622?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/running.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1552674605-db6ffd4facb5?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/film-night.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/travel.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/vinyl.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1461360228754-6e81c478b882?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/weekend-market.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1488459716781-31db52582fe9?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/coffee-chat.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1521017432531-fbd92d768814?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/picnic.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1529156069898-49953e39b3ac?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/night-photo.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1519608487953-e999c86e7455?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/gallery.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1561214115-f2f134cc4912?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |
| images/activity-photos/ceramics.jpg | 虚构活动主题配图 | [来源](https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?fm=jpg&fit=crop&w=1200&q=82) | 清单与文件匹配，通用许可已查 | 补照片页、作者及适用权利；未确认则替换 | PENDING |


仓库另保留 Comic Neue 的 OFL、Tailwind 的 MIT 与 Preline 的许可文本。许可范围需对应到具体文件。可向 A 提议选用许可明确的现有字体作为替换候选，再测试界面。它们的许可不能转用于上表其他来源的文件。


## 伦理与可持续性

| 设计问题 | 本轮可核对的实现及分析 | 依据与未覆盖范围 |
|---|---|---|
| 举报信息应向谁展示 | 会员只看自己的回执，工作人员详情才能显示内部处理备注。测试使用虚构内容。后续应制定保留与删除流程，逐项说明需要收集哪些信息。 | [ICO 数据最小化指南](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/)；该页正处更新审查中。本轮未确定生产运营的司法辖区或完成合规审计。 |
| 用户能否控制联系 | 双方同意后聊天，支持结束和屏蔽；解除屏蔽保留关闭状态。界面回执准确描述已经保存这一事实。 | 候选权限代码和本轮 E5-01 至 E5-03。社会价值可讨论用户控制与减少意外接触，尚无真实用户研究证明降低孤独感。 |
| 图片、视频、字体能否用于展示和分发 | 将来源、内置许可、实际加载与用途逐项核对，分别提交处置建议。 | [GOV.UK 版权概览](https://www.gov.uk/copyright)与上方逐项来源。还需 A/C 对展示、录屏与文件分发的具体使用作决定。 |
| 窄屏和键盘能否到达安全控件 | 本轮在 320 px 模拟视口中走通举报、审核和屏蔽／解除，检查可见焦点与页面宽度。 | [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)。屏幕阅读器、真实手机与完整符合性审计尚未覆盖。 |
| 媒体和网络的资源成本 | 静态资源本地提供；隐藏页面会暂停视频和聊天轮询。候选仍含 3,066,890 字节首页视频，前台聊天约每 3 秒轮询。建议 A 比较静态首屏、媒体压缩和轮询策略，并实测传输量。 | [W3C Web Sustainability Guidelines 草案](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20261016/)。该文件为 Group Note Draft。项目没有能耗或碳排测量，无法量化节省。 |
| 演示边界 | 使用虚构账号与报告；消息和报告保存在数据库。尚无有人值守的运营审核、端到端加密、账户恢复和自助数据删除。 | 候选 /privacy 及 CANDIDATE_README.md。本轮没有生产用户或运营验证。 |

本章所列官方资料由 Codex 在本次资料核查中读取。它们不证明本人在早期开发时已经阅读这些来源。本人后续可以就其中一项判断补充自己的理解与选择。

## 回交与仍需本人或队友完成的事项

| 事项 | 当前状态 | 下一位负责人 |
|---|---|---|
| W2／W3 历史日期、本人消息和辅助来源 | 已依据旧聊天补齐可核对部分。未找到的早期行动及小时数保留待确认。 | E 仅补记录外的事实 |
| W5 技术检查和证据链接 | COMPLETE WITH STATED LIMITS。源码校验、构建、运行、图片和结果已整理。 | E 查看交付记录 |
| 个人独立体验及 D 复核 | PARTIAL。E 已给出屏蔽后重试应被拒绝的判断，并确认亲自看过相关流程。具体查看环节、操作和观察结果待记录。 | E |
| 逐项素材决定、落实和改动后的复查 | PENDING。建议在表内逐项填写决定、日期和新版本。 | A/C，必要时 E 复测 |
| F 对 E 的独立复核 | PENDING。需要真实日期、范围、意见和回应。 | F |
| 回交秦天／新的 PR | 本轮通过 [PR #31](https://github.com/hansu650/thematic-friend-finder/pull/31) 回交，分支为 codex/e-w5-evidence-20261130。独立复核与 A 整合待完成。 | E / A |
| W6 正式个人报告 | 用户要求暂缓，已有个人素材另存私人目录。 | E 后续继续 |

候选源码、数据库和私人材料保留在本地。回交目录包含证据记录、适合共享的结果和虚构截图。需要作出个人判断的事项留给实际参与者，技术检查结果已经逐项记录。

## W6 补充 · 公开演示材料

2026 年 12 月 5 日（Asia/Shanghai），Codex 从 [W2/W5 回交 PR](https://github.com/hansu650/thematic-friend-finder/pull/31)、上文历史核对及 W5 日志整理。下表的运行结果均来自 11 月 30 日候选 `85a03f96e7c13937663762473070c5bcc7b0c6a9` 的虚构夹具检查。E 提供的历史证据和场景判断见上文；运行与本轮材料整理均由 Codex 执行。

| Presentation fact | Evidence and scope |
| --- | --- |
| A member can see their own report receipt. The receipt stays “Recorded” after staff review and does not expose the internal note. | [Member receipt](./images/E_W5_receipt.png) and [W5 browser results](./logs/E_W5_browser_retest.json). |
| Ordinary members were denied access to staff review, while the fictional staff account could view and process a test report. | [Staff view](./images/E_W5_staff.png) and the W5 permission matrix above. |
| Unblocking did not reopen the old conversation. A retry with the original message identifier remained denied. | [Unblock capture](./images/E_W5_unblock.png) and W5 browser results. The browser test covered one blocking direction. |

建议演示先从虚构举报人的安全页展示 Recorded，再用虚构工作人员账号打开审核详情，最后返回会员回执对照两个视角。可直接使用已存截图；现场演示使用团队确认的候选和角色，切换前先排练。该顺序截至本次整理尚无彩排记录。课程原型没有实时运营审核服务。素材最终处置仍以 A/C 的实际决定及执行记录为准。

**English speaking notes.** “Here is the member's receipt and the corresponding staff view. We kept the member status as ‘Recorded’ and left the internal note with staff. On the tested candidate, other ordinary accounts could not view this receipt or open the staff review pages. We also checked that unblocking did not reopen the old conversation. These checks used fictional accounts in the course prototype.”

公开演示要点已整理，待 A 整合和实际彩排。私人反思、MMUTube 链接验证及 Moodle 提交状态仍待本人确认。

## 9 December integration update by A

The public W6 facts were reviewed and merged in [#53](https://github.com/hansu650/thematic-friend-finder/pull/53). A final PPT upload, live rehearsal and private course submission are separate activities; the merge records sourced public preparation only.

F's 4 December permission-configuration and asset-document review is now received in [the reviewed F record](./F_evidence_and_review.md), Section 3.4. It supports that limited source/document review and does not establish a new E browser run, final material clearance or a second-person handover. E's own review scope for D and personal observations remain pending where stated above.
