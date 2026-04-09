import Link from "next/link";

const kategoriler = [
  { ad: "Toz Baharatlar", ikon: "🌶️", slug: "toz-baharatlar" },
  { ad: "Tane Baharatlar", ikon: "🫘", slug: "tane-baharatlar" },
  { ad: "Şifalı Bitkiler", ikon: "🌿", slug: "sifali-bitkiler" },
  { ad: "Kökler", ikon: "🫚", slug: "kokler" },
  { ad: "Yaprak Ürünleri", ikon: "🍃", slug: "yaprak-urunleri" },
  { ad: "Organik Ürünler", ikon: "✅", slug: "organik-urunler" },
  { ad: "Karışım Baharatlar", ikon: "🥄", slug: "karisim-baharatlar" },
  { ad: "Endüstriyel Hammadde", ikon: "🏭", slug: "endustriyel-hammadde" },
];

const nasılCalisir = [
  { adim: "1", baslik: "Talep Oluşturun", aciklama: "Almak istediğiniz ürünü, miktarı ve detayları girerek ücretsiz talep oluşturun.", renk: "#A85A2A" },
  { adim: "2", baslik: "Teklif Alın", aciklama: "Doğrulanmış tedarikçiler talebinizi görür ve size fiyat teklifi gönderir.", renk: "#2F5D50" },
  { adim: "3", baslik: "Karşılaştırın & Seçin", aciklama: "Gelen teklifleri karşılaştırın, en uygun tedarikçiyi seçin ve anlaşın.", renk: "#D4A437" },
];

const avantajlar = [
  { ikon: "🔒", baslik: "Güvenli Platform", aciklama: "Tüm kullanıcılar telefon doğrulaması ile kayıt olur." },
  { ikon: "👁️", baslik: "Gizli Fiyatlar", aciklama: "Tedarikçiler birbirlerinin tekliflerini göremez." },
  { ikon: "🆓", baslik: "İlk 3 Ay Ücretsiz", aciklama: "Başlangıç döneminde hiçbir taraftan ücret alınmaz." },
  { ikon: "🌍", baslik: "Geniş Ağ", aciklama: "Yüzlerce doğrulanmış tedarikçiye erişin." },
];

const ornekTalepler = [
  { urun: "Kimyon (Tane)", miktar: "500 kg", konum: "İstanbul", sure: "3 gün", teklifSayisi: 5 },
  { urun: "Zerdeçal (Toz)", miktar: "1 ton", konum: "Ankara", sure: "1 gün", teklifSayisi: 8 },
  { urun: "Adaçayı (Yaprak)", miktar: "200 kg", konum: "İzmir", sure: "5 gün", teklifSayisi: 3 },
  { urun: "Karabiber (Tane)", miktar: "2 ton", konum: "Bursa", sure: "2 gün", teklifSayisi: 11 },
];

export default function AnaSayfa() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, #2E2A26 0%, #3d3530 50%, #2F5D50 100%)", padding: "5rem 1.5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(168,90,42,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212,164,55,0.1) 0%, transparent 50%)" }}></div>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ display: "inline-block", backgroundColor: "rgba(212,164,55,0.15)", border: "1px solid rgba(212,164,55,0.3)", borderRadius: "9999px", padding: "0.4rem 1.2rem", marginBottom: "1.5rem" }}>
            <span style={{ color: "#D4A437", fontSize: "0.85rem", fontWeight: "600" }}>🎉 İlk 3 ay tamamen ücretsiz</span>
          </div>
          <h1 style={{ color: "white", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: "800", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            Baharat ve Şifalı Bitki<br />
            <span style={{ color: "#D4A437" }}>Tedarikinde Yeni Nesil</span><br />
            Teklif Sistemi
          </h1>
          <p style={{ color: "#c9c0b4", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Talebinizi yayınlayın, güvenilir tedarikçilerden rekabetçi fiyat teklifleri alın. Türkiye&apos;nin baharat B2B platformu.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/talep-olustur" className="btn-primary" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>
              Ücretsiz Talep Oluştur
            </Link>
            <Link href="/talepler" style={{ color: "white", textDecoration: "none", fontWeight: "600", fontSize: "1rem", padding: "0.875rem 2rem", border: "2px solid rgba(255,255,255,0.3)", borderRadius: "0.5rem" }}>
              Talepleri İncele →
            </Link>
          </div>
          <div style={{ display: "flex", gap: "3rem", justifyContent: "center", marginTop: "3rem", flexWrap: "wrap" }}>
            {[["500+", "Aktif Tedarikçi"], ["1.200+", "Tamamlanan İşlem"], ["50+", "Ürün Kategorisi"]].map(([sayi, etiket]) => (
              <div key={etiket} style={{ textAlign: "center" }}>
                <div style={{ color: "white", fontSize: "1.75rem", fontWeight: "800" }}>{sayi}</div>
                <div style={{ color: "#c9c0b4", fontSize: "0.8rem" }}>{etiket}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section style={{ padding: "4rem 1.5rem", backgroundColor: "#F7F2E8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#2E2A26", marginBottom: "0.5rem" }}>Ürün Kategorileri</h2>
            <p style={{ color: "#6b6460" }}>Baharat ve şifalı bitki kategorilerinde talep oluşturun</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "1rem" }}>
            {kategoriler.map((kat) => (
              <Link key={kat.slug} href={`/talepler?kategori=${kat.slug}`} style={{ textDecoration: "none" }}>
                <div className="card" style={{ textAlign: "center", cursor: "pointer", padding: "1.25rem 1rem" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{kat.ikon}</div>
                  <div style={{ fontSize: "0.8rem", fontWeight: "600", color: "#2E2A26" }}>{kat.ad}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nasıl Çalışır */}
      <section style={{ padding: "4rem 1.5rem", backgroundColor: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#2E2A26", marginBottom: "0.5rem" }}>Nasıl Çalışır?</h2>
            <p style={{ color: "#6b6460" }}>3 adımda tedarikçilerden teklif alın</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
            {nasılCalisir.map((adim) => (
              <div key={adim.adim} style={{ textAlign: "center" }}>
                <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: adim.renk, color: "white", fontSize: "1.5rem", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                  {adim.adim}
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2E2A26", marginBottom: "0.5rem" }}>{adim.baslik}</h3>
                <p style={{ color: "#6b6460", fontSize: "0.9rem", lineHeight: 1.6 }}>{adim.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Son Talepler */}
      <section style={{ padding: "4rem 1.5rem", backgroundColor: "#F7F2E8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#2E2A26", marginBottom: "0.25rem" }}>Son Talepler</h2>
              <p style={{ color: "#6b6460" }}>Yeni yayınlanan alım talepleri</p>
            </div>
            <Link href="/talepler" className="btn-outline" style={{ fontSize: "0.875rem" }}>Tümünü Gör</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
            {ornekTalepler.map((talep, i) => (
              <div key={i} className="card" style={{ borderLeft: "4px solid #A85A2A" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.75rem" }}>
                  <h3 style={{ fontWeight: "700", color: "#2E2A26", fontSize: "1rem" }}>{talep.urun}</h3>
                  <span className="badge-acik">Açık</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                  <div style={{ fontSize: "0.85rem", color: "#6b6460" }}>📦 {talep.miktar}</div>
                  <div style={{ fontSize: "0.85rem", color: "#6b6460" }}>📍 {talep.konum}</div>
                  <div style={{ fontSize: "0.85rem", color: "#6b6460" }}>⏰ {talep.sure} kaldı</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.85rem", color: "#A85A2A", fontWeight: "600" }}>{talep.teklifSayisi} teklif</span>
                  <Link href="/giris" className="btn-primary" style={{ fontSize: "0.8rem", padding: "0.4rem 1rem" }}>Teklif Ver</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avantajlar */}
      <section style={{ padding: "4rem 1.5rem", backgroundColor: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#2E2A26", marginBottom: "0.5rem" }}>Neden Baharat Borsası?</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {avantajlar.map((avantaj, i) => (
              <div key={i} className="card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{avantaj.ikon}</div>
                <h3 style={{ fontWeight: "700", color: "#2E2A26", marginBottom: "0.5rem" }}>{avantaj.baslik}</h3>
                <p style={{ color: "#6b6460", fontSize: "0.875rem", lineHeight: 1.6 }}>{avantaj.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "4rem 1.5rem", background: "linear-gradient(135deg, #A85A2A, #2F5D50)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ color: "white", fontSize: "2rem", fontWeight: "800", marginBottom: "1rem" }}>Hemen Başlayın</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", marginBottom: "2rem", lineHeight: 1.6 }}>
            İlk 3 ay boyunca hem alıcılar hem tedarikçiler için tamamen ücretsiz.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/kayit?rol=alici" style={{ backgroundColor: "white", color: "#A85A2A", textDecoration: "none", padding: "0.875rem 2rem", borderRadius: "0.5rem", fontWeight: "700", fontSize: "0.95rem" }}>
              Alıcı Olarak Kayıt Ol
            </Link>
            <Link href="/kayit?rol=tedarikci" style={{ backgroundColor: "transparent", color: "white", textDecoration: "none", padding: "0.875rem 2rem", borderRadius: "0.5rem", fontWeight: "700", fontSize: "0.95rem", border: "2px solid white" }}>
              Tedarikçi Olarak Kayıt Ol
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
