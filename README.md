# 上海餐饮数据观察（Hexo + Matery）

基于 `上海餐饮_清洗后.xlsx`（64,028 条记录、9 个字段）只读全量分析后另建的独立数据博客。

- **博客名称**：上海餐饮数据观察（作者：黄籽皓）
- **线上地址**：https://95fzjgf4mh-byte.github.io/shanghai-catering-blog/
- **GitHub 仓库**：https://github.com/95fzjgf4mh-byte/shanghai-catering-blog
  - `main` 分支：Hexo 源码（默认分支），`themes/matery` 已内置。
  - `gh-pages` 分支：`hexo deploy` 自动发布的静态网页（GitHub Pages 读取此分支根目录）。
- **本地目录**：`C:\Users\1\WorkBuddy\2026-12-25-22-46-06\shanghai-catering-blog`
- **原表下载**：博客内提供未改动的 Excel 字节副本 `source/downloads/shanghai-catering-cleaned.xlsx`（复制自 `上海餐饮_清洗后.xlsx`）。

## 内容结构

1. 主分析长文《6.4万条餐饮数据里的上海食光》（7 个本地 ECharts 交互图表 + 数据口径说明，无外网 CDN 依赖）
2. 榜单与字段口径附录（28 品类全表、17 区标签全表、高点评/高评分记录、价格异常值、二次清洗建议）
3. 关于页、分类页、标签页、原表直接下载

> 注：用户文字中提到“上海餐饮_清洗后(1).xlsx”，实际找到并读取的是其明确引用路径下的 `上海餐饮_清洗后.xlsx`（2,891,425 字节）。所有分析为只读，未改动原文件。

## 常用维护命令

在本目录执行：

```bash
npm install
npm run server    # 本地预览：http://localhost:4000/shanghai-catering-blog/
npm run clean
npm run build
npm run deploy    # 部署静态文件到 gh-pages 分支
```

一键部署：

```bash
npx hexo clean && npx hexo generate && npx hexo deploy
```
