import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

const DEMO_TALEPLER = [
  { id: "1", productName: "Kimyon (Tane)", status: "ACIK", _count: { offers: 5 }, offerDeadline: new Date(Date.now() + 3 * 86400000), createdAt: new Date(Date.now() - 2 * 86400000) },
  { id: "2", productName: "Zerdeçal (Toz)", status: "ACIK", _count: { offers: 8 }, offerDeadline: new Date(Date.now() + 1 * 86400000), createdAt: new Date(Date.now() - 5 * 86400000) },
  { id: "3", productName: "Adaçayı (Yaprak)", status: "SONUCLANDI", _count: { offers: 3 }, offerDeadline: new Date(Date.now() - 2 * 86400000), createdAt: new Date(Date.now() - 10 * 86400000) },
];

const DEMO_TEKLIFLER = [
  { id: "t1", requestId: "1", supplier: { companyName: "Güneş Baharat Ltd." }, unitPrice: 85, currency: "TRY", leadTime: "3-5 gün", status: "BEKLEMEDE", createdAt: new Date(Date.now() - 1 * 86400000) },
  { id: "t2", requestId: "1", supplier: { companyName: "Anadolu Tedarik A.Ş." }, unitPrice: 78, currency: "TRY", leadTime: "7 gün", status: "BEKLEMEDE", createdAt: new Date(Date.now() - 2 * 86400000) },
  { id: "t3", requestId: "2", supplier: { companyName: "Ege Baharat San." }, unitPrice: 120, currency: "TRY", leadTime: "2-3 gün", status: "KABUL_EDILDI", createdAt: new Date(Date.now() - 3 * 86400000) },
];

export default async function AliciDashboard() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) redirect("/giris");
  if (user.role !== "ALICI" && user.role !== "ADMIN") redirect("/tedarikci");

  const ozet = { acikTalep: 2, toplamTeklif: 13, bekleyenTeklif: 5 };

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Başlık */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#2E2A26" }}>Alıcı Paneli</h1>
          <p style={{ color: "#6b6460" }}>Hoş geldiniz, {user.fullName}</p>
        </div>
        <Link href="/talep-olustur" className="btn-primary">+ Yeni Talep Oluştur</Link>
      </div>

      {/* Özet Kartları */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { etiket: "Açık Talep", deger: ozet.acikTalep, renk: "#A85A2A", ikon: "📋" },
          { etiket: "Toplam Teklif", deger: ozet.toplamTeklif, renk: "#2F5D50", ikon: "📨" },
          { etiket: "Bekleyen Teklif", deger: ozet.bekleyenTeklif, renk: "#D4A437", ikon: "⏳" },
        ].map((k) => (
          <div key={k.etiket} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{k.ikon}</div>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: k.renk }}>{k.deger}</div>
            <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>{k.etiket}</div>
          </div>
        ))}
      </div>

      {/* Taleplerim */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26", marginBottom: "1rem" }}>Taleplerim</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {DEMO_TALEPLER.map((talep) => (
            <div key={talep.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem", backgroundColor: "#f9f7f3", borderRadius: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <div>
                <div style={{ fontWeight: "600", color: "#2E2A26", fontSize: "0.95rem" }}>{talep.productName}</div>
                <div style={{ fontSize: "0.75rem", color: "#6b6460", marginTop: "0.2rem" }}>
                  {talep._count.offers} teklif · {talep.status === "ACIK" ? "Açık" : "Sonuçlandı"}
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <span className={talep.status === "ACIK" ? "badge-acik" : "badge-beklemede"}>
                  {talep.status === "ACIK" ? "Açık" : "Sonuçlandı"}
                </span>
                <Link href={`/talepler/${talep.id}`} className="btn-outline" style={{ fontSize: "0.75rem", padding: "0.3rem 0.75rem" }}>
                  Teklifleri Gör
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Son Teklifler */}
      <div className="card">
        <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26", marginBottom: "1rem" }}>Son Gelen Teklifler</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #f0ebe3" }}>
                {["Tedarikçi", "Talep", "Birim Fiyat", "Teslim Süresi", "Durum", "İşlem"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#6b6460", fontWeight: "600", fontSize: "0.8rem" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DEMO_TEKLIFLER.map((teklif) => (
                <tr key={teklif.id} style={{ borderBottom: "1px solid #f0ebe3" }}>
                  <td style={{ padding: "0.75rem" }}><strong>{teklif.supplier.companyName}</strong></td>
                  <td style={{ padding: "0.75rem", color: "#6b6460" }}>Talep #{teklif.requestId}</td>
                  <td style={{ padding: "0.75rem", color: "#A85A2A", fontWeight: "700" }}>{teklif.unitPrice} {teklif.currency}/kg</td>
                  <td style={{ padding: "0.75rem", color: "#6b6460" }}>{teklif.leadTime}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <span className={teklif.status === "KABUL_EDILDI" ? "badge-acik" : "badge-beklemede"}>
                      {teklif.status === "BEKLEMEDE" ? "Beklemede" : "Kabul Edildi"}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <button className="btn-secondary" style={{ fontSize: "0.75rem", padding: "0.3rem 0.75rem", cursor: "pointer" }}>
                      Detay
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
