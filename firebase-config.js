export const firebaseConfig = {
  apiKey: "AIzaSyDg4ic4yKmOiXySYs7XLmdK2THUOIs47EY",
  authDomain: "shahn-store-fef9e.firebaseapp.com",
  projectId: "shahn-store-fef9e",
  storageBucket: "shahn-store-fef9e.firebasestorage.app",
  messagingSenderId: "1055014489238",
  appId: "1:1055014489238:web:2e906203eba1a3096106b7"
};
export const SHOP_PHONE = "963930087064";

export const DEFAULT_CATALOG = {
  ff:  { name:"فري فاير", unit:"جوهرة", sub:"جواهر",
    packs:[100,310,520,1060,2180,5600].map((n,i)=>({l:n+" جوهرة",p:[1,3,5,10,20,50][i]})),
    mems:[{l:"اشتراك أسبوعي",p:2},{l:"اشتراك شهري",p:9},{l:"بوياه باس",p:3}] },
  pubg:{ name:"ببجي موبايل", unit:"شدة", sub:"شدات UC",
    packs:[60,325,660,1800,3850,8100].map((n,i)=>({l:n+" شدة",p:[1,5,10,25,50,100][i]})),
    mems:[] }
};
export const PAY_NUMBER = "0982279725";

if (typeof document !== "undefined") {
  const btn = document.getElementById("reqBal");
  if (btn && !document.getElementById("payNum")) {
    const box = document.createElement("div");
    box.id = "payNum";
    box.className = "card";
    const t = document.createElement("div");
    t.textContent = "حوّل المبلغ على رقم سيرياتيل كاش:";
    const n = document.createElement("div");
    n.className = "big";
    n.style.fontSize = "28px";
    n.textContent = PAY_NUMBER;
    const c = document.createElement("button");
    c.className = "btn ghost";
    c.type = "button";
    c.textContent = "نسخ الرقم";
    c.onclick = () => navigator.clipboard.writeText(PAY_NUMBER).then(() => { c.textContent = "تم النسخ"; }, () => {});
    box.append(t, n, c);
    btn.before(box);
  }
}
