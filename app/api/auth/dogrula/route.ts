import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { phone, code } = await req.json();

    if (!phone || !code) {
      return NextResponse.json({ error: "Telefon ve kod gerekli." }, { status: 400 });
    }

    const phoneClean = phone.replace(/\s/g, "");

    const verification = await prisma.phoneVerification.findFirst({
      where: { phone: phoneClean, code, isUsed: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "desc" },
    });

    if (!verification) {
      return NextResponse.json({ error: "Geçersiz veya süresi dolmuş kod." }, { status: 400 });
    }

    await prisma.phoneVerification.update({ where: { id: verification.id }, data: { isUsed: true } });
    await prisma.user.update({ where: { id: verification.userId }, data: { isPhoneVerified: true } });

    const user = await prisma.user.findUnique({ where: { id: verification.userId } });
    if (!user) return NextResponse.json({ error: "Kullanıcı bulunamadı." }, { status: 404 });

    const token = await createSession({ userId: user.id, role: user.role, phone: user.phone });

    const response = NextResponse.json({
      message: "Doğrulama başarılı.",
      user: { id: user.id, role: user.role, fullName: user.fullName },
    });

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
