
"use client";

import { useState } from "react";

const categories = [
  "تمام اشتہارات",
  "موبائل",
  "الیکٹرانکس",
  "گاڑیاں",
  "پراپرٹی",
  "فیشن",
  "فرنیچر",
  "نوکریاں",
];

const ads = [
  { title: "استعمال شدہ اسمارٹ فون", price: "Rs. 25,000", city: "لاہور", category: "موبائل", emoji: "📱" },
  { title: "نئی LED اسمارٹ ٹی وی", price: "Rs. 45,000", city: "کراچی", category: "الیکٹرانکس", emoji: "📺" },
  { title: "موٹر سائیکل اچھی حالت میں", price: "Rs. 85,000", city: "اسلام آباد", category: "گاڑیاں", emoji: "🏍️" },
  { title: "خوبصورت صوفہ سیٹ", price: "Rs. 35,000", city: "ملتان", category: "فرنیچر", emoji: "🛋️" },
  { title: "مردانہ فیشن واچ", price: "Rs. 3,500", city: "لاہور", category: "فیشن", emoji: "⌚" },
  { title: "گھر کرائے کے لیے", price: "Rs. 25,000 / ماہ", city: "راولپنڈی", category: "پراپرٹی", emoji: "🏠" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("تمام اشتہارات");

  const filteredAds = ads.filter((ad) => {
    const matchesSearch =
      ad.title.includes(search) || ad.city.includes(search);
    const matchesCategory =
      category === "تمام اشتہارات" || ad.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main dir="rtl" style={{ minHeight: "100vh", background: "#f4f6f8", color: "#172033", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#087f5b", color: "white", padding: "18px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ margin: 0, fontSize: 27 }}>GoGa Shopping</h1>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button style={headerButton}>لاگ اِن</button>
          <button style={headerButton}>اکاؤنٹ بنائیں</button>
        </div>
      </header>

      <section style={{ background: "#e2f5ed", padding: "45px 5%", textAlign: "center" }}>
        <h2 style={{ fontSize: 30, margin: "0 0 12px" }}>خریدیں بھی، بیچیں بھی!</h2>
        <p style={{ fontSize: 17 }}>پاکستان اور دنیا بھر میں اپنی پسند کی چیزیں تلاش کریں۔</p>

        <div style={{ display: "flex", maxWidth: 650, margin: "25px auto", gap: 8 }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="کیا تلاش کرنا چاہتے ہیں؟"
            style={{ flex: 1, minWidth: 0, padding: 14, border: "1px solid #ccc", borderRadius: 8, fontSize: 16 }}
          />
          <button style={greenButton}>تلاش</button>
        </div>

        <button style={{ ...greenButton, padding: "14px 30px" }}>
          + اپنا اشتہار دیں
        </button>
      </section>

      <section style={{ padding: "28px 5%" }}>
        <h2>تمام کیٹیگریز</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              style={{
                padding: "11px 17px",
                borderRadius: 25,
                border: "1px solid #087f5b",
                background: category === item ? "#087f5b" : "white",
                color: category === item ? "white" : "#087f5b",
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section style={{ padding: "10px 5% 45px" }}>
        <h2>تازہ ترین اشتہارات</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 15 }}>
          {filteredAds.map((ad, index) => (
            <article key={index} style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px #00000012" }}>
              <div style={{ height: 125, background: "#e8f3ee", display: "grid", placeItems: "center", fontSize: 65 }}>
                {ad.emoji}
              </div>
              <div style={{ padding: 13 }}>
                <h3 style={{ fontSize: 16, margin: "5px 0" }}>{ad.title}</h3>
                <strong style={{ color: "#087f5b" }}>{ad.price}</strong>
                <p style={{ color: "#687386", fontSize: 13 }}>📍 {ad.city}</p>
                <button style={{ ...greenButton, width: "100%" }}>تفصیل دیکھیں</button>
              </div>
            </article>
          ))}
        </div>
        {filteredAds.length === 0 && <p>کوئی اشتہار نہیں ملا۔</p>}
      </section>

      <footer style={{ background: "#172033", color: "white", textAlign: "center", padding: 25 }}>
        <h3>GoGa Shopping</h3>
        <p>خرید و فروخت کا آسان عالمی پلیٹ فارم</p>
        <p>About Us | Contact Us | Privacy Policy</p>
        <small>© 2026 GoGa Shopping. All rights reserved.</small>
      </footer>
    </main>
  );
}

const greenButton = {
  background: "#087f5b",
  color: "white",
  border: "none",
  borderRadius: 8,
  padding: "11px 16px",
  cursor: "pointer",
  fontSize: 15,
};

const headerButton = {
  background: "white",
  color: "#087f5b",
  border: "none",
  borderRadius: 7,
  padding: "10px 14px",
  cursor: "pointer",
};
