// 店名、連結、Firebase 設定都集中在這裡，改一處全站同步
export const CONFIG = {
  shopName: "宵兔",
  subName: "The Warren",
  discord: "https://discord.gg/u3mV7mMDXP",
  adminEmail: "admin@example.com", // 後台登入用，只有你的密碼是機密，這個信箱不用藏
  slotsPerSession: 5,
  firebase: { apiKey: "", authDomain: "", projectId: "", appId: "" } // 貼上 Firebase 專案設定
};
