"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

function DogrulamaFormu() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const phone = searchParams.get("phone") || "";

  const [kod, setKod] = useState("");
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    try {
      const res = await fetch("/api/auth/dogrula", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code: kod }),
      });
      const data = await res.json();
      if (!res.ok) {
        setHata(data.error || "Doğrulama hatası.");
      } else {
        const role = data.user?.role;
        if (role === "ADMIN") router.push("/admin");
        else if (role === "TEDARIKCI") router.push("/tedarikci");
        else router.push("/alici");
      }
    } catch {
      setHata("Sunucu hatası.");
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "420px" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📱</div>
        <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#2E2A26", marginBottom: "0.5rem" }}>Telefon Doğrulama</h1>
        <p style={{ color: "#6b6460", fontSize: "0.9rem" }}>
          <strong>{phone}</strong> numarasına SMS ile gönderilen 6 haneli kodu girin.
        </p>
        <div style={{ backgroundColor: "#fef9c3", border: "1px solid #fde047", borderRadius: "0.5rem", padding: "0.75rem", marginTop: "1rem", fontSize: "0.8rem", color: "#854d0e" }}>
          Demo mod: Doğrulama kodunu sunucu loglarından (terminal) görebilirsiniz.
        </div>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "#2E2A26", marginBottom: "0.4rem" }}>Doğrulama Kodu</label>
            <input
              type="text"
              required
              maxLength={6}
              placeholder="000000"
              value={kod}
              onChange={e => setKod(e.target.value.replace(/\D/g, ""))}
              style={{ textAlign: "center", fontSize: "1.5rem", letterSpacing: "0.3em", fontWeight: "700" }}
            />
          </div>

          {hata && (
            <div style={{ backgroundColor: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "0.5rem", padding: "0.75rem", fontSize: "0.875rem", color: "#991b1b" }}>
              {hata}
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={yukleniyor || kod.length !== 6} style={{ textAlign: "center", opacity: (yukleniyor || kod.length !== 6) ? 0.7 : 1, cursor: (yukleniyor || kod.length !== 6) ? "not-allowed" : "pointer" }}>
            {yukleniyor ? "Doğrulanıyor..." : "Doğrula"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.875rem", color: "#6b6460", marginTop: "1.25rem" }}>
          <Link href="/kayit" style={{ color: "#A85A2A", fontWeight: "600", textDecoration: "none" }}>← Geri Dön</Link>
        </p>
      </div>
    </div>
  );
}

export default function DogrulamaSayfasi() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", backgroundColor: "#F7F2E8" }}>
      <Suspense fallback={<div>Yükleniyor...</div>}>
        <DogrulamaFormu />
      </Suspense>
    </div>
  );
}
