import type { Locale } from './home';

export const analyticsCopy = {
  en: {
    title: 'Website analytics',
    text: 'With your permission, NNPC uses Google Analytics cookies to measure how visitors find the site, which pages they view and which contact links they use. You can change your choice in the footer.',
    allow: 'Allow analytics',
    decline: 'Decline analytics',
    settings: 'Analytics settings',
    privacy: 'Privacy policy',
  },
  'zh-tw': {
    title: '網站流量分析',
    text: '經你同意後，NNPC 會使用 Google Analytics 的 Cookie，統計訪客如何找到網站、瀏覽哪些頁面及點擊哪些聯絡連結。你可隨時在頁尾修改選擇。',
    allow: '同意分析',
    decline: '拒絕分析',
    settings: '流量分析設定',
    privacy: '隱私權政策',
  },
  th: {
    title: 'การวิเคราะห์การใช้งานเว็บไซต์',
    text: 'เมื่อคุณให้ความยินยอม NNPC จะใช้คุกกี้ของ Google Analytics เพื่อดูว่าผู้เข้าชมพบเว็บไซต์จากที่ใด เปิดดูหน้าใด และคลิกลิงก์ติดต่อช่องทางใด คุณเปลี่ยนการตั้งค่าได้ที่ส่วนท้ายของเว็บไซต์',
    allow: 'อนุญาตการวิเคราะห์',
    decline: 'ปฏิเสธการวิเคราะห์',
    settings: 'ตั้งค่าการวิเคราะห์',
    privacy: 'นโยบายความเป็นส่วนตัว',
  },
} satisfies Record<Locale, Record<string, string>>;
