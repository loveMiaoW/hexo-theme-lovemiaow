# 主题预览站

这个目录是一个独立 Hexo 站点，用于演示 `hexo-theme-lovemiaow`。

## 本地运行

```bash
npm install
mkdir -p themes/lovemiaow
cp -R ../layout ../scripts ../source ../_config.yml themes/lovemiaow/
npm start
```

打开 `http://localhost:4000/hexo-theme-lovemiaow/`。

## 构建

```bash
npm run build
```

产物在 `public/`。推送到主题仓库的 `master` 后，GitHub Actions 会自动将预览站发布到 `gh-pages` 分支。
