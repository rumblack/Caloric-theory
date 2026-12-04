/* 店主可編輯設定：請勿在此放密碼或私人 API 金鑰。 */
window.SHOP_CONFIG = {
  name: 'Angulus',
  notice: '本店所有商品皆以 FF14 遊戲內貨幣 Gil 計價。',
  contactLabel: 'Discord 聯絡店主',
  contactUrl: '', // 例如 https://discord.gg/你的邀請連結 ，留空則隱藏
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbw9wIt64Onps7LeJGWG2ccVwRzA3BrX2bnSW6ydkGC_OrGfbeqHMU8Db1abA--dNGwS/exec', // 貼上 Apps Script 網頁應用程式 /exec 網址，啟用 Google 試算表接單
  orderBackend: 'google', // google: Google Sheets；formspree: 原有備援
  formEndpoint: 'https://formspree.io/f/xbgodgak', // 在 Formspree 建立表單後填入 https://formspree.io/f/xxxxxxxx ，空白時不能線上送單
  // 裝備顯示文字：key 必須與網站原有裝備名稱一致，以保留 Google 後端固定價識別。
  equipmentDisplay: {
    '典禮套裝（740）': { name: '典禮套裝', note: '品級 740' },
    '宮廷愛人（770/7.4）': { name: '宮廷愛人', note: '品級 770・7.4' },
    '雀翎套裝＋金拇指工具組（750）': { name: '雀翎＋金拇指工具組', note: '品級 750' }
  },
};
