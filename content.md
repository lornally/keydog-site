<!--
  官网所有文字都在这个文件里改。
  规则：
  - 「# key」开始一个文字块，key 不要改；下面写对应的文字
  - 「- 」开头的行是列表项；feature_cards 每项格式：- 标题 | 描述
  - 允许写简单的 HTML 标签，比如 <a> <code>
  - 改完运行 node build.mjs 生成 index.html（push 后 GitHub Action 也会自动构建）
-->

# title
Keydog — 全键盘脑图 + 日记 + 便签 + 待办

# description
Keydog：全键盘脑图 + 日记 + 便签 + 待办，纯文本 .dog 文件。macOS / iOS / Windows / Linux 下载，Android / 鸿蒙制作中。

# og_description
像编辑器一样操作脑图。全键盘脑图 + 日记 + 便签 + 待办。

# eyebrow
macOS 原生（iCloud + QuickLook）· Windows · Linux · iOS 原生（iCloud）· Android · 鸿蒙

# h1
全键盘脑图 + 日记 + 便签 + 待办

# lead
像编辑器一样操作脑图。摆脱鼠标操作暴政，双手不必离开键盘。

# cta_download
下载

# cta_all
查看全部下载

# cta_releases
查看 Releases

# meta
macOS · Windows · Linux · iOS · Android · 鸿蒙

# shot_caption
界面截图（macOS 版；Windows / Linux 版布局与功能一致）

# features_title
功能

# features_sub
最伟大的脑图软件是 FreeMind；在无法再使用它的那一刻，作为铁粉做了这个替代品。

# feature_cards
- 全键盘操作 | 方向键导航，空格进入编辑，Tab 新建儿子，Enter 新建弟弟。像编辑器一样操作脑图。
- 纯文本 .dog 文件 | 基于缩进的纯文本树文档。任何编辑器都能打开，方便 diff、备份与版本管理。
- 多种脑图形态 | 双边脑图、左轴、右轴、spine 垂直脊椎，随时切换文档形态。
- 标签页、分栏、多窗口 | 同时打开多个脑图，拆成左右分栏或多窗口对照；最近打开记录可恢复。
- 搜索、聚焦、链接 | 搜索定位节点，聚焦子树，逐层折叠展开，节点之间可建立链接。
- AI / MCP | 内置 <code>--mcp</code> 入口，AI 客户端可直接读写本地 <code>.dog</code> 文件。

# download_title
下载

# download_sub
macOS / iOS 走 App Store（iOS 审核中）；Windows / Linux 安装包与 SHA256 见 <a href="https://github.com/lornally/keydog-releases/releases/latest">Releases</a>。

# mac_desc
App Store · M 版：Apple 芯片（M1 及以上），macOS 15.0+ · Intel 版：macOS 12.0+

# mac_arm_btn
下载 M 版

# mac_intel_btn
下载 Intel 版

# mac_arm_url
https://apps.apple.com/cn/app/keydog/id6772076327?mt=12

# mac_intel_url
https://apps.apple.com/cn/app/keydog-for-intel/id6777452500?mt=12

# ios_desc
iPhone · iOS 17+

# ios_list
- 上架名称：keydog for ios
- 当前审核中，App Store 链接在上线后生效

# ios_btn
App Store 链接

# ios_url
https://apps.apple.com/cn/app/id6834687727

# win_desc
Windows 10 1809+ / Windows 11

# win_list
- 解压后双击 <code>main.exe</code>
- 未签名：SmartScreen 提示时点「更多信息 → 仍要运行」
- 版本 26.12.15.205.f01688

# win_btn
下载 Windows zip

# win_url
https://github.com/lornally/keydog-releases/releases/download/v26.12.15.f01688/Keydog-26.12.15.205.f01688-windows-x64.zip

# linux_desc
Ubuntu 等主流 x64 发行版

# linux_list
- 缺库：<code>sudo apt install libegl1 libxkbcommon-x11-0 libxcb-cursor0</code>
- 版本 26.12.15.204.f01688

# linux_cmd
mkdir keydog
tar -xzf Keydog-26.12.15.204.f01688-linux-x64.tar.gz -C keydog
cd keydog && chmod +x main.bin && ./main.bin

# linux_btn
下载 Linux tar.gz

# linux_url
https://github.com/lornally/keydog-releases/releases/download/v26.12.15.f01688/Keydog-26.12.15.204.f01688-linux-x64.tar.gz

# android_desc
制作中，暂未发布。

# harmony_desc
制作中，暂未发布。

# notes_title
说明

# notes_sub
Windows / Linux 版是免费本地版，不追 macOS 功能对等。

# notes
- 无 iCloud 云日记、版本历史、QuickLook、文件关联、托盘；本地编辑与 <code>.dog</code> 文件格式和 macOS 版相同。
- 未签名、未做安装器，也暂无自动更新；升级请重新下载。Windows 首次运行会触发 SmartScreen。
- 标题点击改名不可用；在文件管理器里改名或移动文件后不跟随。
- macOS 主版本通过 Mac App Store 发布，保留 iCloud 同步与 QuickLook；iOS 版与 macOS 版共用同一 iCloud 日记。
- 桌面版不开源；移动版 <a href="https://github.com/lornally/keyios">keyios</a> 与格式库 <a href="https://github.com/lornally/teadog">teadog</a> 开源。
- 问题反馈：<a href="https://github.com/lornally/keydog-releases/issues">GitHub Issues</a>（欢迎用中文提意见）。

# privacy_title
隐私

# privacy_items
- 不收集个人信息
- 不联网传输数据
- 所有文件存储在本地

# footer_left
© 2026 Keydog · 桌面版不开源，移动版与格式库开源
