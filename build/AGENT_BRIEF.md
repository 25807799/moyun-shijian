# 墨韵诗笺 · 数据编写规范（供写内容的子代理阅读）

目标：为单文件网页「墨韵诗笺」扩充诗库。你只需产出一个数据文件，不要改其它文件，不要写页面代码。

## 输出

- 文件路径：由任务指定（如 `E:\deepsleep\build\data8.js`），UTF-8，无 BOM。
- 文件内容：**仅**若干个 JS 对象字面量，用逗号分隔，不要外层 `[ ]`，不要 `const`，不要注释，不要 markdown 代码围栏。
- 写完后自检：
  ```
  cd E:\deepsleep\build
  node -e "const fs=require('fs');const a=eval('['+fs.readFileSync('data8.js','utf8')+']');console.log(a.length, a.map(p=>p.id).join(','))"
  ```
  必须无语法错误、无重复 id。

## 每首的字段

```js
{
  id: "chunjianghuayueye",        // 小写拼音，唯一，不含空格与标点
  title: "春江花月夜",
  author: "张若虚",
  dynasty: "唐",                  // 仅限：先秦 汉 魏 晋 南北朝 唐 五代 宋 元 明 清 近现代
  genre: "诗",                    // 仅限：诗 词 曲 赋 文
  form: "七言歌行",               // 诗：五言绝句/七言绝句/五言律诗/七言律诗/五言古诗/七言古诗/乐府/歌行 等；词：词牌名；曲：曲牌名
  lines: ["春江潮水连海平", "海上明月共潮生", "滟滟随波千万里", "何处春江无月明"],
  split: 0,                       // 可选。词的上下片分界：第一处断片的行下标；不分片则不写
  tags: ["月夜", "思乡"],          // 2–4 个，用于检索
  notes: [["滟滟", "波光荡漾的样子。"], ["流霜", "形容月光如霜，白茫茫一片。"]],  // 4–8 条
  trans: "……",                   // 白话译文，逐句对应，60–160 字
  appreciation: "……"             // 赏析，80–200 字
}
```

## 硬性要求

1. **原文必须准确**，用通行简体版本，句读以标点切割；`lines` 每行一个完整句（绝句 4 行、律诗 8 行）。**每行不超过 12 字**；七言句就是一整句 7 字。
2. 词必须**按句拆行**（一行一逗/句），长调行数多也没关系；`split` 指向下片第一行下标。
3. **注释**：只注难字、地名、典故、器物，词语从原文/标题中选取；释义 8–30 字，不要百科式长段。
4. **译文**：白话，通顺，不逐字硬译，不要加入原文没有的情节。
5. **赏析**：写手法与情感落点（起承转合、意象、声律、作者处境），禁止「这首诗表达了诗人对…的喜爱之情」这类套话；可引用一两句前人评语。
6. 全部中文标点（，。、；：？！「」），不要英文标点，不要生造诗句。
7. 赋、骈文：`genre` 用 `赋` 或 `文`，加 `prose: true`，`lines` 是**段落数组**（每段 40–90 字，保留原文标点），不设 `split`；`form` 写「骈文」「赋」或具体如「抒情小赋」。
8. 已收录的 47 首不要重复（见任务里给的排除清单，包含 id 与题名）。

## 已有 47 首（不要重复）

jingyesi 静夜思 / wanglushanpubu 望庐山瀑布 / zaofabaidicheng 早发白帝城 / chunwang 春望 / wangyue 望岳 / denggao 登高 / shanjuqiuming 山居秋暝 / xiangsi 相思 / luzhai 鹿柴 / chunxiao 春晓 / dengguanquelou 登鹳雀楼 / liangzhouci_wangzhihuan 凉州词 / chusai 出塞 / fengqiaoyebo 枫桥夜泊 / jinse 锦瑟 / yeyujibei 夜雨寄北 / qingming 清明 / youzhiyin 游子吟 / songyuaner 送元二使安西 / huanghelousong 黄鹤楼送孟浩然之广陵 / shuidiaogetou 水调歌头 / niannujiaochibi 念奴娇·赤壁怀古 / dingfengbo 定风波 / jiangchengzi 江城子·乙卯正月二十日夜记梦 / rumengling 如梦令 / shengshengman 声声慢 / yijianmei 一剪梅 / yulinling 雨霖铃 / qingyuan 青玉案·元夕 / pozhenzi 破阵子 / xijiangyue 西江月·夜行黄沙道中 / manjianghong 满江红 / queqiaoxian 鹊桥仙 / yumeiren 虞美人 / busuanzi_yongmei 卜算子·咏梅 / sumuzhe 苏幕遮·怀旧 / tianjingsha_qiusi 天净沙·秋思 / shanpoyang_tongguan 山坡羊·潼关怀古 / tianjingsha_chun 天净沙·春 / sikuaiyu 四块玉·别情 / guanju 关雎 / jianjia 蒹葭 / guancanghai 观沧海 / yinjiu 饮酒·其五 / changgexing 长歌行 / jihaizashi 己亥杂诗·其五 / changxiangsi 长相思·山一程
