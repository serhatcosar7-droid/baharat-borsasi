import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, companyName, phone, password, role } = body;

    if (!fullName || !phone || !password || !role) {
      return NextResponse.json({ error: "Tüm zorunlu alanları doldurun." }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "Şifre en az 8 karakter olmalıdır." }, { status: 400 });
    }

    const phoneClean = phone.replace(/\s/g, "");
    const existing = await prisma.user.findUnique({ where: { phone: phoneClean } });
    if (existing) {
      return NextResponse.json({ error: "Bu telefon numarası zaten kayıtlı." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        fullName,
        companyName: companyName || null,
        phone: phoneClean,
        passwordHash,
        role,
        isPhoneVerified: true, // Demo: doğrulama atlandı
      },
    });

    // Direkt oturum aç
    const token = await createSession({ userId: user.id, role: user.role, phone: user.phone });

    const response = NextResponse.json({
      message: "Kayıt başarılı.",
      user: { id: user.id, role: user.role, fullName: user.fullName },
    }, { status: 201 });

    response.cookies.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Sunucu hatası." }, { status: 500 });
  }
}
