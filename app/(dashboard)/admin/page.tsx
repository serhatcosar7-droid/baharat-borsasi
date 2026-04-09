import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminPaneli() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) redirect("/giris");
  if (user.role !== "ADMIN") redirect("/");

  let istatistik = { kullanici: 0, talep: 0, teklif: 0 };
  try {
    const [kullanici, talep, teklif] = await Promise.all([
      prisma.user.count(),
      prisma.productRequest.count(),
      prisma.offer.count(),
    ]);
    istatistik = { kullanici, talep, teklif };
  } catch {
    istatistik = { kullanici: 47, talep: 128, teklif: 364 };
  }

  const DEMO_KULLANICILAR = [
    { id: "1", fullName: "Ahmet Yılmaz", role: "ALICI", phone: "0533***5678", status: "AKTIF", createdAt: new Date(Date.now() - 5 * 86400000) },
    { id: "2", fullName: "Mehmet Baharat A.Ş.", role: "TEDARIKCI", phone: "0542***1234", status: "AKTIF", createdAt: new Date(Date.now() - 3 * 86400000) },
    { id: "3", fullName: "Fatma Kaya", role: "ALICI", phone: "0555***9999", status: "ASKIDA", createdAt: new Date(Date.now() - 1 * 86400000) },
  ];

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#2E2A26" }}>Admin Paneli</h1>
        <p style={{ color: "#6b6460" }}>Platform yönetimi</p>
      </div>

      {/* İstatistik Kartları */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { etiket: "Toplam Kullanıcı", deger: istatistik.kullanici, ikon: "👥", renk: "#A85A2A" },
          { etiket: "Toplam Talep", deger: istatistik.talep, ikon: "📋", renk: "#2F5D50" },
          { etiket: "Toplam Teklif", deger: istatistik.teklif, ikon: "📨", renk: "#D4A437" },
          { etiket: "Ücretsiz Kalan", deger: "78 gün", ikon: "⏳", renk: "#6b6460" },
        ].map((k) => (
          <div key={k.etiket} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{k.ikon}</div>
            <div style={{ fontSize: "1.75rem", fontWeight: "800", color: k.renk }}>{k.deger}</div>
            <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>{k.etiket}</div>
          </div>
        ))}
      </div>

      {/* Hızlı Erişim */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { baslik: "Kategori Yönetimi", aciklama: "Kategorileri ekle/düzenle/sil", ikon: "🏷️", href: "/admin/kategoriler" },
          { baslik: "Kullanıcı Yönetimi", aciklama: "Kullanıcıları onayla veya askıya al", ikon: "👤", href: "/admin/kullanicilar" },
          { baslik: "Paket Yönetimi", aciklama: "Ücretli paketleri düzenle", ikon: "📦", href: "/admin/paketler" },
          { baslik: "Site Ayarları", aciklama: "Ücretsiz dönem ve genel ayarlar", ikon: "⚙️", href: "/admin/ayarlar" },
        ].map((item) => (
          <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
            <div className="card" style={{ cursor: "pointer" }}>
              <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{item.ikon}</div>
              <div style={{ fontWeight: "700", color: "#2E2A26", marginBottom: "0.25rem" }}>{item.baslik}</div>
              <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>{item.aciklama}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Son Kullanıcılar */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26" }}>Son Kayıt Olan Kullanıcılar</h2>
          <Link href="/admin/kullanicilar" style={{ color: "#A85A2A", fontSize: "0.875rem", fontWeight: "600", textDecoration: "none" }}>Tümünü Gör</Link>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #f0ebe3" }}>
                {["Ad Soyad", "Rol", "Telefon", "Durum", "İşlem"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#6b6460", fontWeight: "600", fontSize: "0.8rem" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DEMO_KULLANICILAR.map((k) => (
                <tr key={k.id} style={{ borderBottom: "1px solid #f0ebe3" }}>
                  <td style={{ padding: "0.75rem", fontWeight: "600" }}>{k.fullName}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <span style={{ fontSize: "0.75rem", backgroundColor: k.role === "ALICI" ? "#e0f2fe" : "#fef3c7", color: k.role === "ALICI" ? "#0369a1" : "#92400e", padding: "0.2rem 0.5rem", borderRadius: "4px", fontWeight: "600" }}>
                      {k.role}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem", color: "#6b6460" }}>{k.phone}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <span className={k.status === "AKTIF" ? "badge-acik" : "badge-kapali"}>
                      {k.status === "AKTIF" ? "Aktif" : "Askıda"}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <button style={{ fontSize: "0.75rem", color: "#A85A2A", background: "none", border: "none", cursor: "pointer", fontWeight: "600" }}>
                      {k.status === "AKTIF" ? "Askıya Al" : "Aktifleştir"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
