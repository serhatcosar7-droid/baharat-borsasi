import Link from "next/link";

const DEMO_TALEP = {
  id: "1",
  productName: "Kimyon (Tane)",
  companyName: "Akdeniz Gıda A.Ş.",
  quantity: 500,
  unit: "kg",
  productForm: "Tane",
  qualityNotes: "1. sınıf, yabancı maddesiz, nem oranı max %10",
  originPreference: "Türkiye veya İran menşeili",
  deliveryLocation: "İstanbul Avrupa Yakası",
  deliveryTerms: "Alıcı deposuna teslim",
  paymentTerms: "Peşin veya 30 gün vadeli",
  offerDeadline: new Date(Date.now() + 3 * 86400000),
  description: "Düzenli aylık alım için tedarikçi arıyoruz. Uzun vadeli iş birliğine açığız.",
  status: "ACIK",
  viewCount: 124,
  createdAt: new Date(Date.now() - 2 * 86400000),
  category: { name: "Tane Baharatlar" },
  _count: { offers: 5 },
};

function kalanSure(tarih: Date): string {
  const fark = tarih.getTime() - Date.now();
  if (fark < 0) return "Süresi doldu";
  const gun = Math.floor(fark / 86400000);
  const saat = Math.floor((fark % 86400000) / 3600000);
  if (gun > 0) return `${gun} gün ${saat} saat kaldı`;
  return `${saat} saat kaldı`;
}

export default function TalepDetaySayfasi() {
  const talep = DEMO_TALEP;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: "0.85rem", color: "#6b6460", marginBottom: "1.5rem" }}>
        <Link href="/" style={{ color: "#A85A2A", textDecoration: "none" }}>Ana Sayfa</Link>
        {" → "}
        <Link href="/talepler" style={{ color: "#A85A2A", textDecoration: "none" }}>Talepler</Link>
        {" → "}
        {talep.productName}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "1.5rem", alignItems: "start" }}>
        {/* Sol - Detay */}
        <div>
          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <div>
                <span style={{ fontSize: "0.75rem", backgroundColor: "#f0ebe3", color: "#6b6460", padding: "0.25rem 0.6rem", borderRadius: "4px", fontWeight: "600" }}>
                  {talep.category.name}
                </span>
                <h1 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#2E2A26", marginTop: "0.5rem" }}>{talep.productName}</h1>
                <p style={{ color: "#6b6460", fontSize: "0.9rem" }}>İlan Sahibi: <strong>{talep.companyName}</strong></p>
              </div>
              <span className="badge-acik">Açık</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
              {[
                ["Miktar", `${talep.quantity} ${talep.unit}`],
                ["Ürün Formu", talep.productForm],
                ["Teslim Yeri", talep.deliveryLocation],
                ["Ödeme", talep.paymentTerms],
                ["Teslim Şekli", talep.deliveryTerms],
                ["Menşei Tercihi", talep.originPreference],
              ].map(([etiket, deger]) => deger ? (
                <div key={etiket} style={{ backgroundColor: "#f9f7f3", borderRadius: "0.5rem", padding: "0.75rem" }}>
                  <div style={{ fontSize: "0.75rem", color: "#6b6460", marginBottom: "0.25rem" }}>{etiket}</div>
                  <div style={{ fontSize: "0.9rem", fontWeight: "600", color: "#2E2A26" }}>{deger}</div>
                </div>
              ) : null)}
            </div>

            {talep.qualityNotes && (
              <div style={{ marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: "700", color: "#2E2A26", marginBottom: "0.4rem" }}>Kalite Beklentisi</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b6460", lineHeight: 1.6 }}>{talep.qualityNotes}</p>
              </div>
            )}

            {talep.description && (
              <div>
                <h3 style={{ fontSize: "0.9rem", fontWeight: "700", color: "#2E2A26", marginBottom: "0.4rem" }}>Açıklama</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b6460", lineHeight: 1.6 }}>{talep.description}</p>
              </div>
            )}
          </div>

          {/* Teklif Formu Girişi */}
          <div className="card" style={{ backgroundColor: "#fdf3ec", border: "1px solid #e8c9a8" }}>
            <h3 style={{ fontWeight: "700", color: "#A85A2A", marginBottom: "0.5rem" }}>Bu talebe teklif vermek ister misiniz?</h3>
            <p style={{ fontSize: "0.875rem", color: "#6b6460", marginBottom: "1rem" }}>
              Teklif verebilmek için tedarikçi hesabıyla giriş yapmanız gerekmektedir. İlk 3 ay ücretsiz teklif verebilirsiniz.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link href="/giris" className="btn-primary">Giriş Yap & Teklif Ver</Link>
              <Link href="/kayit?rol=tedarikci" className="btn-outline">Tedarikçi Kayıt</Link>
            </div>
          </div>
        </div>

        {/* Sağ - Özet */}
        <div>
          <div className="card" style={{ marginBottom: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: "#A85A2A" }}>{talep._count.offers}</div>
            <div style={{ fontSize: "0.875rem", color: "#6b6460" }}>Teklif Geldi</div>
            <div style={{ borderTop: "1px solid #f0ebe3", margin: "1rem 0", paddingTop: "1rem" }}>
              <div style={{ fontSize: "0.85rem", color: "#D4A437", fontWeight: "700" }}>⏰ {kalanSure(talep.offerDeadline)}</div>
              <div style={{ fontSize: "0.75rem", color: "#6b6460", marginTop: "0.25rem" }}>Son teklif tarihi</div>
            </div>
            <div style={{ borderTop: "1px solid #f0ebe3", paddingTop: "1rem" }}>
              <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>👁️ {talep.viewCount} görüntülenme</div>
            </div>
          </div>

          <div className="card">
            <h4 style={{ fontWeight: "700", color: "#2E2A26", marginBottom: "0.75rem", fontSize: "0.9rem" }}>Platform Güvencesi</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["✅ Doğrulanmış kullanıcılar", "🔒 Teklif gizliliği", "📞 İletişim koruması", "⚖️ Şeffaf süreç"].map(item => (
                <li key={item} style={{ fontSize: "0.8rem", color: "#6b6460" }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
