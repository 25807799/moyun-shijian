# 墨韵诗笺 · 诗词歌赋

一个纯静态的中文古典诗词网页：47 首唐诗、宋词、元曲与先秦汉魏名篇，含注释、译文、赏析、全文搜索、朝代/作者/体裁筛选、收藏、批注，以及按诗意自动配色的「诗笺」海报（1080×1440，可下载）。

- 单文件运行：`墨韵诗笺.html`，零依赖、零外链，手机与桌面自适应。
- 收藏与批注保存在浏览器本地（`localStorage`），不上传任何数据。

## 目录结构

```
index.html              # 入口，自动跳转到 墨韵诗笺.html
墨韵诗笺.html            # 构建产物（可以直接双击打开）
build/
  app.html              # 页面模板（样式 + 脚本 + POEMS 占位符）
  data1.js … data5.js   # 诗词数据，一首一个对象
  poster.js             # 诗笺主题与水墨图元
  validate.js           # 数据校验（node）
tools/
  build.js              # 校验 + 合成单文件
```

## 本地预览

- 直接双击 `index.html` 或 `墨韵诗笺.html`；
- 想在手机上预览，在本目录执行 `python -m http.server 8181`，手机连同一 Wi-Fi 打开 `http://本机IP:8181/`。

## 发布到 GitHub Pages（免费）

1. 注册 GitHub 账号，新建 **Public** 仓库（例如 `moyun-shijian`），不要勾选 README。
2. 在仓库首页点 **Add file → Upload files**，把这个文件夹里的全部内容（`index.html`、`墨韵诗笺.html`、`build/`、`tools/`）拖进去，Commit。
3. 打开 **Settings → Pages**，Source 选 **Deploy from a branch**，Branch 选 `main`、目录 `/ (root)`，Save。
4. 等 1–2 分钟，访问 `https://你的用户名.github.io/moyun-shijian/`。

公开仓库的 Pages 完全免费；只有把仓库设为私有再发布才需要 GitHub Pro（$4/月）。免费额度：仓库 1 GB、流量 100 GB/月、每小时 10 次构建。

## 修改内容后如何更新

1. 改 `build/data*.js`（加一首诗＝追加一个对象，字段见下）。
2. 执行 `node tools/build.js`：先校验数据，通过后重新生成 `墨韵诗笺.html`。
3. 把新的 `墨韵诗笺.html` 上传覆盖到仓库（网页上传或 `git push`），Pages 会自动重新构建，约 1 分钟生效；浏览器若仍是旧版，强制刷新一次。

字段示例：

```js
{ id: "jingyesi", title: "静夜思", author: "李白", dynasty: "唐", genre: "诗",
  form: "五言绝句", lines: ["床前明月光", "疑是地上霜", "举头望明月", "低头思故乡"],
  tags: ["思乡", "月夜"], notes: [["床", "井栏"], ["疑是", "好像是"]],
  trans: "……", appreciation: "……" }
```

- `dynasty` 限定：先秦 / 汉 / 魏 / 晋 / 唐 / 五代 / 宋 / 元 / 清；`genre` 限定：诗 / 词 / 曲。
- 词牌建议按句读把每句拆成一行（每行 ≤13 字），`split` 指定下片从第几行开始；小序可放 `pre`。
- 诗笺主题在 `build/poster.js` 的 `POSTER_MAP` 里按 `id` 指定，未指定时按体裁/朝代兜底。

## 版权说明

诗词原文属公有领域；注释、译文、赏析为原创撰写。若要限制转载，可自行添加 LICENSE（例如 CC BY-NC 4.0）。
