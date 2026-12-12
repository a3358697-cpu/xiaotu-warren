// 店名、連結、Firebase 設定都集中在這裡，改一處全站同步
export const CONFIG = {
  shopName: "宵兔",
  subName: "The Warren",
  discord: "https://discord.gg/u3mV7mMDXP",
  adminEmail: "admin@xiaotu-warren.com", // 後台登入用，只有你的密碼是機密，這個信箱不用藏
  slotsPerSession: 5,
  firebase: { apiKey: "AIzaSyDzQh73sIZKMg7tAkXdF2LZOFBtek-2DGE", authDomain: "xiaotu-warren.firebaseapp.com", projectId: "xiaotu-warren", appId: "1:948297876630:web:c0f431d40dda0d7ea76eb7" } // 貼上 Firebase 專案設定
};