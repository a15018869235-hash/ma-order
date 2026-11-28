# 碼上有單數位整合官網

這是可獨立部署的繁體中文靜態網站。首頁在 index.html，獨立展示在 demo.html。解壓後直接開啟 index.html 即可本機預覽，無須安裝套件或連線。

## 公開部署

1. 確認獨立的目標 repository 與公開部署授權。
2. 將這個資料夾中的檔案放進該 repository 的 main 分支根目錄，包含隱藏檔 .nojekyll。
3. 到 GitHub 的 Settings → Pages，選擇 Deploy from a branch、main、/(root)，儲存並等待部署成功。
4. 從 Pages 設定開啟站點，檢查首頁、獨立展示與手機導覽。頁面與檔案使用相對路徑，適用於 repository 子路徑。

[GitHub Pages 發布來源設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 內容維護

- index.html 管理產品狀態、案例、收費、硬體、合作、教學與聯絡文案。
- demo.html 與 demo.js 管理獨立展示。點餐、預約、排名與報價只使用頁面內的虛構資料。
- site.js 的需求摘要只下載文字檔。LINE 好友連結與 QR Code 在首頁聯絡區。正式售價確認後，再更新首頁。
- 頁首使用指定的「碼上有單簡約活力標誌」原圖（ma-order-wordmark.png），分頁圖示取自同一圖案。hero.jpg 是生成的情境示意。
- 案例內容依湯達人桌邊點餐、湯達人餐車版、碗粿張及 WR 學院網站的既有程式整理。網站未連結營業點餐頁或接入營業資料。





