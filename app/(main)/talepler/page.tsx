import Link from "next/link";
import { prisma } from "@/lib/prisma";

const DEMO_TALEPLER = [
  { id: "1", productName: "Kimyon (Tane)", companyName: "Akdeniz Gıda A.Ş.", quantity: 500, unit: "kg", deliveryLocation: "İstanbul", offerDeadline: new Date(Date.now() + 3 * 86400000), status: "ACIK", _count: { offers: 5 }, category: { name: "Tane Baharatlar" }, productForm: "Tane" },
  { id: "2", productName: "Zerdeçal (Toz)", companyName: "Sağlık Market Ltd.", quantity: 1000, unit: "kg", deliveryLocation: "Ankara", offerDeadline: new Date(Date.now() + 1 * 86400000), status: "ACIK", _count: { offers: 8 }, category: { name: "Toz Baharatlar" }, productForm: "Toz" },
  { id: "3", productName: "Adaçayı (Yaprak)", companyName: "Ege Bitki San.", quantity: 200, unit: "kg", deliveryLocation: "İzmir", offerDeadline: new Date(Date.now() + 5 * 86400000), status: "ACIK", _count: { offers: 3 }, category: { name: "Şifalı Bitkiler" }, productForm: "Yaprak" },
  { id: "4", productName: "Karabiber (Tane)", companyName: "Global Baharat Co.", quantity: 2000, unit: "kg", deliveryLocation: "Bursa", offerDeadline: new Date(Date.now() + 2 * 86400000), status: "ACIK", _count: { offers: 11 }, category: { name: "Tane Baharatlar" }, productForm: "Tane" },
  { id: "5", productName: "Tarçın (Kabuk)", companyName: "Anadolu Baharat", quantity: 300, unit: "kg", deliveryLocation: "Konya", offerDeadline: new Date(Date.now() + 7 * 86400000), status: "ACIK", _count: { offers: 2 }, category: { name: "Kabuklu Ürünler" }, productForm: "Kabuk" },
  { id: "6", productName: "Nane (Kuru)", companyName: "Karadeniz Gıda", quantity: 150, unit: "kg", deliveryLocation: "Trabzon", offerDeadline: new Date(Date.now() + 4 * 86400000), status: "ACIK", _count: { offers: 6 }, category: { name: "Yaprak Ürünleri" }, productForm: "Yaprak" },
];

function kalanSure(tarih: Date): string {
  const fark = tarih.getTime() - Date.now();
  if (fark < 0) return "Süresi doldu";
  const gun = Math.floor(fark / 86400000);
  const saat = Math.floor((fark % 86400000) / 3600000);
  if (gun > 0) return `${gun} gün kaldı`;
  return `${saat} saat kaldı`;
}

export default async function TaleplerSayfasi() {
  let talepler = [];
  try {
    talepler = await prisma.productRequest.findMany({
      where: { isPublic: true, status: "ACIK" },
      include: { category: true, _count: { select: { offers: true } } },
      orderBy: { createdAt: "desc" },
    }) as typeof DEMO_TALEPLER;
  } catch {
    talepler = DEMO_TALEPLER;
  }

  const gosterilecek = talepler.length > 0 ? talepler : DEMO_TALEPLER;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Başlık */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "800", color: "#2E2A26", marginBottom: "0.25rem" }}>Alım Talepleri</h1>
          <p style={{ color: "#6b6460" }}>{gosterilecek.length} aktif talep bulunuyor</p>
        </div>
        <Link href="/talep-olustur" className="btn-primary">+ Talep Oluştur</Link>
      </div>

      {/* Filtreler */}
      <div className="card" style={{ marginBottom: "1.5rem", padding: "1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "0.75rem" }}>
          <select style={{ fontSize: "0.875rem" }}>
            <option value="">Tüm Kategoriler</option>
            <option>Toz Baharatlar</option>
            <option>Tane Baharatlar</option>
            <option>Şifalı Bitkiler</option>
            <option>Yaprak Ürünleri</option>
            <option>Organik Ürünler</option>
          </select>
          <input type="text" placeholder="Ürün ara..." style={{ fontSize: "0.875rem" }} />
          <input type="text" placeholder="Şehir / Teslim yeri" style={{ fontSize: "0.875rem" }} />
          <select style={{ fontSize: "0.875rem" }}>
            <option value="">Sıralama: Yeni</option>
            <option>Sıralama: Eski</option>
            <option>Teklif Sayısı</option>
            <option>Son Tarih</option>
          </select>
        </div>
      </div>

      {/* Talep Listesi */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
        {gosterilecek.map((talep) => (
          <div key={talep.id} className="card" style={{ borderLeft: "4px solid #A85A2A", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.75rem" }}>
              <div>
                <span style={{ fontSize: "0.7rem", backgroundColor: "#f0ebe3", color: "#6b6460", padding: "0.2rem 0.5rem", borderRadius: "4px", fontWeight: "600" }}>
                  {talep.category?.name}
                </span>
                <h3 style={{ fontWeight: "700", color: "#2E2A26", fontSize: "1.05rem", marginTop: "0.4rem" }}>{talep.productName}</h3>
              </div>
              <span className="badge-acik">{talep.status === "ACIK" ? "Açık" : talep.status}</span>
            </div>

            <p style={{ fontSize: "0.85rem", color: "#6b6460", marginBottom: "0.75rem" }}>
              {talep.companyName}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "1rem" }}>
              <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>
                <span style={{ fontWeight: "600", color: "#2E2A26" }}>Miktar:</span> {talep.quantity} {talep.unit}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>
                <span style={{ fontWeight: "600", color: "#2E2A26" }}>Form:</span> {talep.productForm}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#6b6460" }}>
                <span style={{ fontWeight: "600", color: "#2E2A26" }}>Şehir:</span> {talep.deliveryLocation}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#D4A437", fontWeight: "600" }}>
                ⏰ {kalanSure(new Date(talep.offerDeadline))}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
              <span style={{ fontSize: "0.85rem", color: "#A85A2A", fontWeight: "600" }}>
                {talep._count.offers} teklif geldi
              </span>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <Link href={`/talepler/${talep.id}`} className="btn-outline" style={{ fontSize: "0.8rem", padding: "0.35rem 0.875rem" }}>
                  Detay
                </Link>
                <Link href={`/giris`} className="btn-primary" style={{ fontSize: "0.8rem", padding: "0.35rem 0.875rem" }}>
                  Teklif Ver
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
