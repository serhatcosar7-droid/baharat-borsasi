import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { phone, password } = await req.json();

    if (!phone || !password) {
      return NextResponse.json({ error: "Telefon ve şifre gerekli." }, { status: 400 });
    }

    const phoneClean = phone.replace(/\s/g, "");
    const user = await prisma.user.findUnique({ where: { phone: phoneClean } });

    if (!user) {
      return NextResponse.json({ error: "Telefon numarası veya şifre hatalı." }, { status: 401 });
    }

    if (user.status === "ASKIDA") {
      return NextResponse.json({ error: "Hesabınız askıya alınmıştır. Lütfen destek ile iletişime geçin." }, { status: 403 });
    }

    const passwordOk = await bcrypt.compare(password, user.passwordHash);
    if (!passwordOk) {
      return NextResponse.json({ error: "Telefon numarası veya şifre hatalı." }, { status: 401 });
    }

    if (!user.isPhoneVerified) {
      return NextResponse.json({ error: "Telefon numaranız henüz doğrulanmamış.", needsVerification: true, phone: phoneClean }, { status: 403 });
    }

    const token = await createSession({ userId: user.id, role: user.role, phone: user.phone });

    const response = NextResponse.json({
      message: "Giriş başarılı.",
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
