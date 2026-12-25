"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main dir="rtl" style={{
      fontFamily: "Arial",
      padding: 25,
      textAlign: "center"
    }}>
      <h1 style={{ color: "#087443" }}>GoGa Shopping</h1>

      <h2>خریدیں بھی، فروخت کریں بھی</h2>

      <p>پاکستان اور دنیا بھر میں خرید و فروخت کریں۔</p>

      <Link href="/login" style={{
        display: "inline-block",
        background: "#087443",
        color: "white",
        padding: "14px 30px",
        borderRadius: 8,
        textDecoration: "none"
      }}>
        Login / Signup
      </Link>
    </main>
  );
}
