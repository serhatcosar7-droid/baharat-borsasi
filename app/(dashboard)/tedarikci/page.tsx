import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

const DEMO_TALEPLER = [
  { id: "1", productName: "Kimyon (Tane)", companyName: "Akdeniz Gıda", quantity: 500, unit: "kg", deliveryLocation: "İstanbul", offerDeadline: new Date(Date.now() + 3 * 86400000), category: { name: "Tane Baharatlar" } },
  { id: "2", productName: "Zerdeçal (Toz)", companyName: "Sağlık Market", quantity: 1000, unit: "kg", deliveryLocation: "Ankara", offerDeadline: new Date(Date.now() + 1 * 86400000), category: { name: "Toz Baharatlar" } },
  { id: "3", productName: "Nane (Kuru)", companyName: "Karadeniz Gıda", quantity: 150, unit: "kg", deliveryLocation: "Trabzon", offerDeadline: new Date(Date.now() + 4 * 86400000), category: { name: "Yaprak Ürünleri" } },
];

const DEMO_TEKLIFLERIM = [
  { id: "t1", productName: "Kimyon (Tane)", unitPrice: 85, currency: "TRY", status: "BEKLEMEDE", validityDate: new Date(Date.now() + 5 * 86400000) },
  { id: "t2", productName: "Adaçayı (Yaprak)", unitPrice: 220, currency: "TRY", status: "KABUL_EDILDI", validityDate: new Date(Date.now() + 2 * 86400000) },
];

export default async function TedarikciDashboard() {
  const user = await getCurrentUser().catch(() => null);
  if (!user) redirect("/giris");
  if (user.role !== "TEDARIKCI" && user.role !== "ADMIN") redirect("/alici");

  const kalanUcretsizGun = 78; // Demo

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Başlık */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: "800", color: "#2E2A26" }}>Tedarikçi Paneli</h1>
          <p style={{ color: "#6b6460" }}>Hoş geldiniz, {user.fullName}</p>
        </div>
        <Link href="/talepler" className="btn-primary">Talepleri İncele</Link>
      </div>

      {/* Ücretsiz Dönem Banner */}
      <div style={{ backgroundColor: "#f0f9f5", border: "1px solid #86efac", borderRadius: "0.75rem", padding: "1rem 1.5rem", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <div style={{ fontWeight: "700", color: "#166534" }}>🎉 Ücretsiz Dönem Aktif</div>
          <div style={{ fontSize: "0.85rem", color: "#166534" }}>Teklif verebilmek için <strong>{kalanUcretsizGun} gün</strong> daha ücretsiz kullanım hakkınız var.</div>
        </div>
        <Link href="/paketler" className="btn-secondary" style={{ fontSize: "0.85rem" }}>Paketleri İncele</Link>
      </div>

      {/* Özet */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { etiket: "Verdiğim Teklif", deger: 2, renk: "#A85A2A", ikon: "📤" },
          { etiket: "Kabul Edilen", deger: 1, renk: "#2F5D50", ikon: "✅" },
          { etiket: "Açık Talep", deger: DEMO_TALEPLER.length, renk: "#D4A437", ikon: "📋" },
        ].map((k) => (
          <div key={k.etiket} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{k.ikon}</div>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: k.renk }}>{k.deger}</div>
            <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>{k.etiket}</div>
          </div>
        ))}
      </div>

      {/* Uygun Talepler */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26", marginBottom: "1rem" }}>Size Uygun Açık Talepler</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {DEMO_TALEPLER.map((talep) => {
            const fark = talep.offerDeadline.getTime() - Date.now();
            const gun = Math.floor(fark / 86400000);
            return (
              <div key={talep.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem", backgroundColor: "#f9f7f3", borderRadius: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
                <div>
                  <div style={{ fontWeight: "600", color: "#2E2A26" }}>{talep.productName}</div>
                  <div style={{ fontSize: "0.75rem", color: "#6b6460", marginTop: "0.2rem" }}>
                    {talep.companyName} · {talep.quantity} {talep.unit} · {talep.deliveryLocation}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{ fontSize: "0.75rem", color: "#D4A437", fontWeight: "600" }}>⏰ {gun} gün</span>
                  <Link href={`/talepler/${talep.id}`} className="btn-primary" style={{ fontSize: "0.75rem", padding: "0.35rem 0.875rem" }}>
                    Teklif Ver
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <Link href="/talepler" style={{ color: "#A85A2A", fontSize: "0.875rem", fontWeight: "600", textDecoration: "none" }}>Tüm Talepleri Gör →</Link>
        </div>
      </div>

      {/* Tekliflerim */}
      <div className="card">
        <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26", marginBottom: "1rem" }}>Verdiğim Teklifler</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {DEMO_TEKLIFLERIM.map((teklif) => (
            <div key={teklif.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem", backgroundColor: "#f9f7f3", borderRadius: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <div>
                <div style={{ fontWeight: "600", color: "#2E2A26" }}>{teklif.productName}</div>
                <div style={{ fontSize: "0.75rem", color: "#A85A2A", fontWeight: "700", marginTop: "0.2rem" }}>
                  {teklif.unitPrice} {teklif.currency}/kg
                </div>
              </div>
              <span className={teklif.status === "KABUL_EDILDI" ? "badge-acik" : "badge-beklemede"}>
                {teklif.status === "BEKLEMEDE" ? "Beklemede" : "Kabul Edildi"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
