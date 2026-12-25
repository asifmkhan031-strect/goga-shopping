
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        setMessage("اکاؤنٹ بنانے کی درخواست مکمل ہوگئی۔ اگر ای میل تصدیق مانگی جائے تو اپنا Inbox چیک کریں۔");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.href = "/";
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "کوئی مسئلہ پیش آیا۔"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#f3f6fb",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <form onSubmit={handleSubmit} style={{
        background: "white",
        padding: 25,
        borderRadius: 16,
        width: "100%",
        maxWidth: 380,
        boxShadow: "0 4px 20px #0001"
      }}>
        <h1 style={{ textAlign: "center", color: "#087443" }}>
          GoGa Shopping
        </h1>

        <h2 style={{ textAlign: "center" }}>
          {isSignup ? "نیا اکاؤنٹ بنائیں" : "لاگ اِن کریں"}
        </h2>

        <label>ای میل</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="اپنی ای میل لکھیں"
          style={inputStyle}
        />

        <label>پاس ورڈ</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="کم از کم 6 حروف"
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "انتظار کریں..." : isSignup ? "اکاؤنٹ بنائیں" : "لاگ اِن"}
        </button>

        {message && (
          <p style={{ textAlign: "center", color: "#b42318" }}>
            {message}
          </p>
        )}

        <p style={{ textAlign: "center" }}>
          {isSignup ? "پہلے سے اکاؤنٹ ہے؟" : "نیا اکاؤنٹ بنانا ہے؟"}
          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
            }}
            style={{
              border: 0,
              background: "none",
              color: "#087443",
              fontWeight: "bold",
              cursor: "pointer",
              marginRight: 6
            }}
          >
            {isSignup ? "لاگ اِن کریں" : "سائن اَپ کریں"}
          </button>
        </p>
      </form>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: 13,
  marginTop: 8,
  marginBottom: 18,
  border: "1px solid #ddd",
  borderRadius: 8,
  boxSizing: "border-box" as const,
  fontSize: 16
};

const buttonStyle = {
  width: "100%",
  padding: 14,
  background: "#087443",
  color: "white",
  border: 0,
  borderRadius: 8,
  fontSize: 17,
  cursor: "pointer"
};
