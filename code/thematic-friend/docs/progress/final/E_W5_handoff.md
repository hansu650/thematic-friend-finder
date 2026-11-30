# E 的 W2 历史补充与 W5 技术验收

给秦天及相关复核成员，整理日期为 2026 年 11 月 30 日。

记录通过 [PR #31](https://github.com/hansu650/thematic-friend-finder/pull/31) 回交，主文件为 [E_evidence_and_review.md](https://github.com/hansu650/thematic-friend-finder/blob/codex/e-w5-evidence-20261130/code/thematic-friend/docs/progress/final/E_evidence_and_review.md)。将本目录的 code 子目录按原相对路径放入团队仓库即可。若目标位置已有后续填写内容，应合并本轮章节并保留原内容。

本轮使用已发布的 85a03f96e7c13937663762473070c5bcc7b0c6a9 候选。79 项 Maven 测试通过，重建 JAR 与公布校验值相同。浏览器通过真实登录权限、回执隔离，以及屏蔽和解除后的同标识重试检查。操作者与自动化辅助已在记录中注明。

需要团队处理的三项工作如下。

- A/C 对素材表逐项选择保留并补依据、替换或省略，记录实际决定。品牌字体的内置声明与当前用途需要优先处理。
- E 以本轮源码、测试和实际运行结果完成自己对 D 的复核，F 独立核对 E 的结果。补真实日期、范围和理由。
- A 改动相关输入后提供新版本，针对受影响的页面和流程复测。本次材料保留旧结果及其版本。

回交目录只包含证据 Markdown、共享结果、可复跑脚本和虚构测试截图。原始数据库、凭据和个人正式反思留在本地。

## 复跑说明

从候选应用目录运行 Maven 检查并记录 JAR SHA-256。浏览器脚本位于证据记录旁的 logs/E_W5_browser_runner.mjs，依赖 Node、Playwright、JSZip、Java 21 与本机 Edge。本次使用 Codex 捆绑依赖，版本见浏览器 JSON。

复跑时设置 JAVA_HOME 为本机 Java 21，MINGLE_NODE_MODULES 为实际 Node 依赖目录，MINGLE_SOURCE_ROOT 为候选应用目录，再以该 JAR 的绝对路径作为脚本第一个参数。脚本只启动新的本机虚构数据库并在结束后停止自己创建的服务。

回交脚本在成功运行版本基础上增加了源码目录参数适配，并通过语法检查。实际执行版本仍保留在本地 evidence/w5-safety-check.mjs，历史失败和复测 JSON 均保留各自日期。
