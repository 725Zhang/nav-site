# 🔮 资源导航站

一个轻量级资源导航网站，包含 AI 工具导航、赚钱 Prompt 模板、免费影视和动漫导航。

## 如何添加内容

所有内容都在 `data/` 文件夹的 JSON 文件中，用任意文本编辑器打开即可修改：

- **AI 工具**: 编辑 `data/tools.json`
- **Prompt 模板**: 编辑 `data/prompts.json`
- **影视平台**: 编辑 `data/movies.json`
- **动漫平台**: 编辑 `data/anime.json`

按照已有格式添加新条目即可，保存后刷新页面就能看到新内容。

## 如何部署上线（免费）

### 方法一：Vercel（推荐，最简单）

1. 注册 https://vercel.com （用 GitHub 账号）
2. 点击 "Add New Project"
3. 选择 `nav-site` 文件夹上传
4. 点击 Deploy，30 秒后获得一个免费域名

### 方法二：Cloudflare Pages

1. 注册 https://pages.cloudflare.com
2. 上传 `nav-site` 文件夹
3. 自动部署并分配域名

### 方法三：GitHub Pages

1. 创建 GitHub 仓库，上传 `nav-site` 文件夹
2. Settings → Pages → 选择分支 → Save
3. 获得 `xxx.github.io` 域名

## 如何修改网站

- 改样式：编辑 `css/style.css`
- 改功能：编辑 `js/main.js`
- 改页面内容：编辑对应的 `.html` 文件

## 技术栈

纯 HTML + CSS + JS，零依赖，零构建，拖入服务器即用。
