# CopyAI Design System

<!-- impeccable:design-schema 1 -->

## Visual World

Campaign Proof Desk：把营销创作理解为一张不断被补全的 campaign brief。官网以可读、直接的编辑节奏建立信任；工作台把输入语境和输出结果并置；后台保留高密度、安静的运营感。

## Palette

- Canvas — `#fdfaf5`：暖白工作底面。
- Ink — `#20201d`：导航、深色演示与高对比文字。
- Signal — `#c93b25`：主行动、生成与重要状态。
- Signal wash — `#fff1ed`：主色低强调背景。
- Proof blue is not part of the current palette; avoid introducing a second competing action color.
- Rule — stone 200/300：区域分界与输入边框。

## Typography

- Interface and display: DM Sans with Microsoft YaHei fallback. 紧凑字距用于主要标题，正文保持舒展可扫读。
- Utility labels: DM Mono only for上下文、状态与简短的系统标识。
- 中文内容使用平台 CJK fallback，不把拉丁展示字体强加给中文正文。

## Layout

- 官网使用宽阔留白、实线分隔与不对称双栏 hero；展示的 brief 是产品机制，而不是无关装饰。
- 工作台采用深色固定侧栏、暖白工作区、清晰的输入/输出双栏。
- 后台延续同一侧栏与色彩语义，但数据视图保持克制，避免营销页式的大型装饰。
- 卡片使用 `12–16px` 圆角、细石色边界及向下扩散的柔和阴影；不要叠加粗边框和大阴影。

## Components and States

- 主按钮使用 Signal 色并带有限制的暖色阴影；次操作使用石色描边。
- 所有输入在聚焦时使用 Signal 环；状态须同时保留文字或图标。
- 生成中状态以“编排营销文案”说明真实进度，空状态明确下一步操作。
- 动效只服务于已有的 loading、下拉和 hover 反馈，尊重系统的 reduced-motion。

## Do Not Regress

- 不回到紫蓝 SaaS 渐变、通用统计 hero、图标+卡片的整页结构或高饱和多色竞赛。
- 不以未验证的客户、转化数据、Logo 墙、评分或商业承诺填充页面。
- 不改变已有 Supabase、Stripe、API、鉴权与路由行为。
