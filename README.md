# Valley Echo / 谷底回音

一个可直接打开的中文文字互动小说原型：序章＋8章，选择改变心境值，最终进入3种结局。Canvas星空和Web Audio背景和弦均由代码绘制/合成。无账号、后端、模型API或构建依赖。

## Run

直接用浏览器打开 `index.html`，或 `python -m http.server 8080` 后访问 localhost:8080。手机可用。点击“开始”后音乐才能在浏览器播放；右上按钮可关闭。

```sh
npm test
npm run check
```

测试需要Node.js 20+，零依赖，无需npm install。测试遍历实际剧情定义，确认节点引用、三结局可达性和结局阈值。它不是浏览器体验测试、无障碍认证或用户体验研究。

## What is and is not implemented

- 已有选择、心境指示、章节进度、三种结局、重开及音乐开关。
- 分支主要汇合回固定章节，改变数值和结局，并非大型分叉剧情树。
- 没有存档、云同步、自由输入生成剧情或运行时AI。游戏剧情中的投递数字是故事内容，不是维护者的真实使用统计。
- 可选Google字体；不可用时回退本机字体，不影响玩法。没有图片、商业音频或第三方模型权重。
- 代码及所附原创故事在维护者授权下以MIT发布。保留原项目`gudi-huiyin`与既有站点，不改其历史；这个独立整理版补充可复现测试、文档和许可证。

## Development history

早期公开源码：https://github.com/suzongsu479-code/gudi-huiyin 。本次整理保留既有设计；从UI逻辑提取`selectEnding`便于独立回归，修正字体@import顺序。没有声称新增实际用户或开源贡献。

See [CONTRIBUTING.md](CONTRIBUTING.md), [CHANGELOG.md](CHANGELOG.md), [ROADMAP.md](ROADMAP.md).
