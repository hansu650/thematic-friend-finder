# W1：找回的个人选题、分组和初始目标

2026-12-03 回顾整理。此前“没有 W1 记录”的结论需要修正：秦天的本地原始个人选题文件和官方分组表均存在。文件的存在及内容不能证明提交回执、准确写作日期、感受或实际会议。

## 原始证据与支持范围

| 来源 | 本次直接读取的内容 | 支持的结论与限制 |
|---|---|---|
| Recipe_Finder_Personal_Statement.docx | Recipe Finder；Python/Flask、SQLite；leader/member 两种计划 | 支持最初拟选题和计划目标；不证明 Python 熟练度、已做周会或已完成开发。 |
| Thematic Project Selection - Groups.pdf，第 1 页 | Group 2: Friend Finder 下列出 Qin Tian；初版列五名成员 | 支持实际组别与题目；不推出分配当天的情绪和讨论。全班学号/邮箱不在公共目录复制。 |
| w1/10-26.md | 关于实习就业价值、写问题与解决方式的简短课堂记录 | 支持 W1 教学材料锚点；周次仍按已有项目日历的推定解释。 |

个人选题原文件 SHA-256：`23dbb5910da3ca692a9fd91997a2045e6755d3838542a91271f14e1beaa1f932`。

## 原文件正文提取

以下为现有个人文件的文字提取，不是 12 月 3 日重新编造的历史经历。它是个人计划材料，不能凭文件名推断没有 AI 辅助。

Recipe Finder Personal Statement

1 Task Name

Recipe Finder

I want to develop a website that helps users find recipes using ingredients they already have. This gives our team a practical problem to solve and lets me contribute to the matching logic and data management.

2 Related Development Technologies

I would use Python and Flask to process ingredient searches and return recipe results. Recipes would be ranked by the proportion of required ingredient types the user has, with missing ingredients shown clearly.

SQLite would store a small curated dataset of recipes, ingredients, quantities, and preparation steps. HTML and CSS would provide ingredient entry and readable results, while JavaScript would support adding and removing ingredients. The prototype would run locally for development and demonstration.

Git and GitHub would track changes and support code reviews. I would use pytest to test matching, input validation, and database queries, alongside browser checks of the complete search process.

3 Personal Work Plan As Team Leader

As team leader, I would agree the minimum viable product with the team: ingredient entry, ranked recipe results, missing ingredient lists, and recipe details. I would divide work into interface design, recipe data preparation, backend matching, and testing. Each task would have an owner, a deadline, and a completion check, with responsibilities agreed according to members' skills and workload.

I would propose a six-week schedule. Week 1 would cover requirements, sample recipes, and task allocation. Week 2 would produce interface sketches, the database structure, and a basic search prototype. During Weeks 3 and 4, we would complete and integrate the core features, testing them as they are added. Week 5 would focus on user feedback and bug fixes. Week 6 would be reserved for final checks, documentation, and the demonstration.

I would hold a weekly meeting and track progress on a shared task board. If a task fell behind, I would discuss the cause, offer help, and reassign work if needed. For technical disagreements, I would compare options against the requirements and test a small example. We would review code before merging and check expected results, including empty input and no matching recipes.

4 Personal Work Plan As Team Member

As a team member, I would take responsibility for the Python matching logic and its connection to SQLite. I would first agree the input and output format with the teammate building the interface. I would then implement ingredient name normalisation, recipe ranking, and missing ingredient lists, using a small test dataset to check the results.

I would break my tasks into weekly goals, report progress at each meeting, and raise blockers early. I would submit small changes for review and help test the application after integration. Throughout the project, I would keep dated notes, commits, and test results showing my contribution and the reasons behind key decisions. Before handover, I would document the matching logic and help explain it in the demonstration.

## 现在可写入反思的事实

“我的早期偏好文件围绕 Recipe Finder，计划练习匹配逻辑、数据管理、任务分工和证据留存；实际分到 Group 2 Friend Finder 后，项目问题域发生变化。两者都有匹配和数据工作，但社交联系增加了权限与安全问题。”

这是现有材料支持的事实与回顾性比较。当时感受、选择改变的个人原因及亲自参与的讨论，应由秦天补充。没有定位到提交回执时，不写“已提交并获批”。
