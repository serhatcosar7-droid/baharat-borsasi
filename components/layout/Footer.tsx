import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#2E2A26", color: "#c9c0b4", marginTop: "auto" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 1.5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <div style={{ width: "32px", height: "32px", backgroundColor: "#A85A2A", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: "bold" }}>B</span>
              </div>
              <span style={{ color: "white", fontWeight: "700", fontSize: "1rem" }}>Baharat Borsası</span>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
              Baharat ve şifalı bitki tedarikinde güvenilir B2B platformu. Alıcılar ve tedarikçileri buluşturuyoruz.
            </p>
            <p style={{ fontSize: "0.8rem", marginTop: "1rem", color: "#D4A437" }}>
              İlk 3 ay ücretsiz teklif sistemi
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 style={{ color: "white", fontWeight: "600", marginBottom: "1rem", fontSize: "0.9rem" }}>Platform</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <li><Link href="/talepler" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Talepleri İncele</Link></li>
              <li><Link href="/talep-olustur" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Talep Oluştur</Link></li>
              <li><Link href="/paketler" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Paketler</Link></li>
              <li><Link href="/kayit" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Tedarikçi Ol</Link></li>
            </ul>
          </div>

          {/* Şirket */}
          <div>
            <h4 style={{ color: "white", fontWeight: "600", marginBottom: "1rem", fontSize: "0.9rem" }}>Şirket</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <li><Link href="/hakkimizda" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Hakkımızda</Link></li>
              <li><Link href="/iletisim" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>İletişim</Link></li>
              <li><Link href="/sss" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Sık Sorulan Sorular</Link></li>
            </ul>
          </div>

          {/* Yasal */}
          <div>
            <h4 style={{ color: "white", fontWeight: "600", marginBottom: "1rem", fontSize: "0.9rem" }}>Yasal</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <li><Link href="/kvkk" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>KVKK / Gizlilik</Link></li>
              <li><Link href="/kullanim-sartlari" style={{ color: "#c9c0b4", textDecoration: "none", fontSize: "0.875rem" }}>Kullanım Şartları</Link></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #3d3832", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.8rem" }}>© 2024 Baharat Borsası. Tüm hakları saklıdır.</p>
          <p style={{ fontSize: "0.8rem" }}>Türkiye&apos;nin Baharat Tedarik Platformu</p>
        </div>
      </div>
    </footer>
  );
}
