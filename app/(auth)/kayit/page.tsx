"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

export default function KayitSayfasi() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rolParam = searchParams.get("rol") || "alici";

  const [rol, setRol] = useState<"alici" | "tedarikci">(rolParam as "alici" | "tedarikci");
  const [form, setForm] = useState({ fullName: "", companyName: "", phone: "", password: "", passwordConfirm: "" });
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHata("");

    if (form.password !== form.passwordConfirm) {
      setHata("Şifreler eşleşmiyor.");
      return;
    }
    if (form.password.length < 8) {
      setHata("Şifre en az 8 karakter olmalıdır.");
      return;
    }

    setYukleniyor(true);
    try {
      const res = await fetch("/api/auth/kayit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role: rol === "alici" ? "ALICI" : "TEDARIKCI" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setHata(data.error || "Kayıt sırasında hata oluştu.");
      } else {
        router.push(`/dogrulama?phone=${encodeURIComponent(form.phone)}`);
      }
    } catch {
      setHata("Sunucu hatası. Lütfen tekrar deneyin.");
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", backgroundColor: "#F7F2E8" }}>
      <div style={{ width: "100%", maxWidth: "480px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "40px", height: "40px", backgroundColor: "#A85A2A", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}>B</span>
              </div>
              <span style={{ fontWeight: "800", fontSize: "1.25rem", color: "#2E2A26" }}>Baharat Borsası</span>
            </div>
          </Link>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#2E2A26", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Hesap Oluşturun</h1>
          <p style={{ color: "#6b6460", fontSize: "0.9rem" }}>İlk 3 ay ücretsiz, hemen başlayın</p>
        </div>

        <div className="card">
          {/* Rol Seçimi */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {(["alici", "tedarikci"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRol(r)}
                style={{
                  padding: "0.75rem",
                  borderRadius: "0.5rem",
                  border: `2px solid ${rol === r ? "#A85A2A" : "#e5e0d8"}`,
                  backgroundColor: rol === r ? "#fdf3ec" : "white",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{r === "alici" ? "🛒" : "🏭"}</div>
                <div style={{ fontSize: "0.85rem", fontWeight: "600", color: rol === r ? "#A85A2A" : "#2E2A26" }}>
                  {r === "alici" ? "Alıcı" : "Tedarikçi"}
                </div>
                <div style={{ fontSize: "0.7rem", color: "#6b6460", marginTop: "0.2rem" }}>
                  {r === "alici" ? "Teklif alıyorum" : "Teklif veriyorum"}
                </div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Ad Soyad *</label>
              <input type="text" required placeholder="Adınız Soyadınız" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Firma Adı {rol === "tedarikci" ? "*" : "(İsteğe bağlı)"}</label>
              <input type="text" required={rol === "tedarikci"} placeholder="Firma adınız" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Telefon Numarası *</label>
              <input type="tel" required placeholder="05XX XXX XX XX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <p style={{ fontSize: "0.75rem", color: "#6b6460", marginTop: "0.3rem" }}>SMS doğrulaması gönderilecek</p>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Şifre *</label>
              <input type="password" required placeholder="En az 8 karakter" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Şifre Tekrar *</label>
              <input type="password" required placeholder="Şifrenizi tekrar girin" value={form.passwordConfirm} onChange={e => setForm({ ...form, passwordConfirm: e.target.value })} />
            </div>

            {hata && (
              <div style={{ backgroundColor: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "0.5rem", padding: "0.75rem", fontSize: "0.875rem", color: "#991b1b" }}>
                {hata}
              </div>
            )}

            <p style={{ fontSize: "0.75rem", color: "#6b6460" }}>
              Kayıt olarak <Link href="/kvkk" style={{ color: "#A85A2A" }}>KVKK</Link> ve <Link href="/kullanim-sartlari" style={{ color: "#A85A2A" }}>Kullanım Şartları</Link>&apos;nı kabul etmiş sayılırsınız.
            </p>

            <button type="submit" className="btn-primary" disabled={yukleniyor} style={{ textAlign: "center", opacity: yukleniyor ? 0.7 : 1, cursor: yukleniyor ? "not-allowed" : "pointer" }}>
              {yukleniyor ? "Kayıt Olunuyor..." : "Kayıt Ol ve Doğrula"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "#6b6460", marginTop: "1.25rem" }}>
            Zaten hesabınız var mı?{" "}
            <Link href="/giris" style={{ color: "#A85A2A", fontWeight: "600", textDecoration: "none" }}>Giriş Yapın</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
