"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{ backgroundColor: "white", borderBottom: "1px solid #e5e0d8", position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ width: "36px", height: "36px", backgroundColor: "#A85A2A", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontWeight: "bold", fontSize: "18px" }}>B</span>
            </div>
            <div>
              <div style={{ fontWeight: "700", fontSize: "1rem", color: "#2E2A26", lineHeight: 1.2 }}>Baharat Borsası</div>
              <div style={{ fontSize: "0.65rem", color: "#A85A2A", letterSpacing: "0.05em" }}>TEDARİK PLATFORMU</div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
          <Link href="/talepler" style={{ color: "#2E2A26", textDecoration: "none", fontSize: "0.9rem", fontWeight: "500" }}>
            Talepler
          </Link>
          <Link href="/hakkimizda" style={{ color: "#2E2A26", textDecoration: "none", fontSize: "0.9rem", fontWeight: "500" }}>
            Hakkımızda
          </Link>
          <Link href="/sss" style={{ color: "#2E2A26", textDecoration: "none", fontSize: "0.9rem", fontWeight: "500" }}>
            SSS
          </Link>
          <Link href="/iletisim" style={{ color: "#2E2A26", textDecoration: "none", fontSize: "0.9rem", fontWeight: "500" }}>
            İletişim
          </Link>
        </div>

        {/* Auth Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Link href="/giris" style={{ color: "#A85A2A", textDecoration: "none", fontWeight: "600", fontSize: "0.9rem" }}>
            Giriş Yap
          </Link>
          <Link href="/kayit" className="btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
            Kayıt Ol
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "0.5rem" }}
          className="mobile-menu-btn"
        >
          <div style={{ width: "24px", height: "2px", backgroundColor: "#2E2A26", marginBottom: "5px" }}></div>
          <div style={{ width: "24px", height: "2px", backgroundColor: "#2E2A26", marginBottom: "5px" }}></div>
          <div style={{ width: "24px", height: "2px", backgroundColor: "#2E2A26" }}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ backgroundColor: "white", borderTop: "1px solid #e5e0d8", padding: "1rem 1.5rem" }}>
          <Link href="/talepler" style={{ display: "block", padding: "0.75rem 0", color: "#2E2A26", textDecoration: "none", borderBottom: "1px solid #f0ebe3" }}>Talepler</Link>
          <Link href="/hakkimizda" style={{ display: "block", padding: "0.75rem 0", color: "#2E2A26", textDecoration: "none", borderBottom: "1px solid #f0ebe3" }}>Hakkımızda</Link>
          <Link href="/sss" style={{ display: "block", padding: "0.75rem 0", color: "#2E2A26", textDecoration: "none", borderBottom: "1px solid #f0ebe3" }}>SSS</Link>
          <Link href="/iletisim" style={{ display: "block", padding: "0.75rem 0", color: "#2E2A26", textDecoration: "none" }}>İletişim</Link>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
            <Link href="/giris" className="btn-outline" style={{ flex: 1, textAlign: "center", fontSize: "0.875rem" }}>Giriş Yap</Link>
            <Link href="/kayit" className="btn-primary" style={{ flex: 1, textAlign: "center", fontSize: "0.875rem" }}>Kayıt Ol</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
