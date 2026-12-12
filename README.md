# 宵兔 The Warren 官網

## 設定步驟
1. Firebase 主控台建立專案 → 啟用 Firestore（正式模式）→ 啟用 Authentication 的「電子郵件/密碼」
2. Authentication 新增一位使用者：信箱填 config.js 的 adminEmail，密碼就是你的後台密碼
3. 專案設定 → 加入網頁應用程式 → 把設定值貼進 config.js 的 firebase
4. Firestore → 規則：貼上 firestore.rules（記得改信箱）→ 發布
5. 部署：npm i -g firebase-tools → firebase login → firebase init hosting（public 填 .，不覆寫檔案）→ firebase deploy
   網址會是 專案ID.web.app，不會顯示 GitHub 帳號

## 日常維護
- 菜單：data/menu.json　店員：data/staff.json（圖片放 img/，img 欄位填路徑）
- 後台：網址/admin.html
