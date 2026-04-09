"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function GirisSayfasi() {
  const router = useRouter();
  const [form, setForm] = useState({ phone: "", password: "" });
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    try {
      const res = await fetch("/api/auth/giris", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setHata(data.error || "Giriş sırasında hata oluştu.");
      } else {
        const role = data.user?.role;
        if (role === "ADMIN") router.push("/admin");
        else if (role === "TEDARIKCI") router.push("/tedarikci");
        else router.push("/alici");
      }
    } catch {
      setHata("Sunucu hatası. Lütfen tekrar deneyin.");
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", backgroundColor: "#F7F2E8" }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "40px", height: "40px", backgroundColor: "#A85A2A", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}>B</span>
              </div>
              <span style={{ fontWeight: "800", fontSize: "1.25rem", color: "#2E2A26" }}>Baharat Borsası</span>
            </div>
          </Link>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#2E2A26", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Giriş Yapın</h1>
          <p style={{ color: "#6b6460", fontSize: "0.9rem" }}>Hesabınıza erişin</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Telefon Numarası</label>
              <input type="tel" required placeholder="05XX XXX XX XX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Şifre</label>
              <input type="password" required placeholder="Şifreniz" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>

            {hata && (
              <div style={{ backgroundColor: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "0.5rem", padding: "0.75rem", fontSize: "0.875rem", color: "#991b1b" }}>
                {hata}
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={yukleniyor} style={{ textAlign: "center", opacity: yukleniyor ? 0.7 : 1, cursor: yukleniyor ? "not-allowed" : "pointer" }}>
              {yukleniyor ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "#6b6460", marginTop: "1.25rem" }}>
            Hesabınız yok mu?{" "}
            <Link href="/kayit" style={{ color: "#A85A2A", fontWeight: "600", textDecoration: "none" }}>Kayıt Olun</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
