# 锻一把刀

手机竖屏的锻刀解压小游戏。选钢、烧红、锤打、淬火、回火、打磨、试刀，每种钢的火候和成品外观都不同。

- 试玩：https://yyship7.github.io/knife-forging-game/
- 英文版：https://yyship7.github.io/knife-forging-game/en/
- 游戏只有一个文件：`public/index.html`。提示文字在 `TEXT`，钢材参数在 `STEELS`，难度参数在 `LEVEL`。
- 英文版由 `node tools/build-en.mjs` 从中文版自动生成（发布时会自动跑）。改了中文文字，要在这个脚本里补上英文，漏了会报错并停止发布。
- 推送到 `main` 会自动发布到 GitHub Pages。

钢材的淬火温度和回火后硬度参考了公开的刀具热处理资料；韧性、耐用、开裂机会等是游戏里的估值，不能当作真实热处理指南。
