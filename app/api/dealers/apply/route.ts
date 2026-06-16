// app/api/dealers/apply/route.ts
import { NextRequest, NextResponse } from "next/server";
import { MongoClient, ServerApiVersion } from "mongodb";

// ─── MongoDB bağlantısı (lazy, build-safe) ─────────────────────────────────────
const COLLECTION = "dealer_applications";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
}

function getClient(): MongoClient {
  const MONGODB_URI = process.env.MONGODB_URI as string;
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable tanımlı değil.");
  }
  if (!globalThis._mongoClient) {
    globalThis._mongoClient = new MongoClient(MONGODB_URI, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
  }
  return globalThis._mongoClient;
}

function getDB() {
  const dbName = process.env.MONGODB_DB_NAME ?? "insaat_db";
  return getClient().db(dbName);
}

// ─── Validation ───────────────────────────────────────────────────────────────
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

interface DealerPayload {
  fullName: string;
  companyName: string;
  city: string;
  phone: string;
  email: string;
}

function validate(body: Partial<DealerPayload>): string | null {
  if (!body.fullName?.trim()) return "fullName gereklidir.";
  if (!body.companyName?.trim()) return "companyName gereklidir.";
  if (!body.city?.trim()) return "city gereklidir.";
  if (!body.phone?.trim()) return "phone gereklidir.";
  if (!body.email?.trim()) return "email gereklidir.";
  if (!isValidEmail(body.email)) return "Geçersiz email formatı.";
  return null;
}

// ─── POST /api/dealers/apply ──────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body: Partial<DealerPayload> = await req.json();

    // Validation
    const validationError = validate(body);
    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    // MongoDB'ye kayıt
    const client = getClient();
    await client.connect();
    const collection = getDB().collection(COLLECTION);

    const document = {
      fullName: body.fullName!.trim(),
      companyName: body.companyName!.trim(),
      city: body.city!.trim(),
      phone: body.phone!.trim(),
      email: body.email!.trim().toLowerCase(),
      status: "pending" as const,   // pending | approved | rejected
      appliedAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await collection.insertOne(document);

    return NextResponse.json(
      {
        success: true,
        message: "Başvurunuz başarıyla alındı.",
        id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[/api/dealers/apply] Hata:", error);
    return NextResponse.json(
      { success: false, message: "Sunucu hatası. Lütfen tekrar deneyin." },
      { status: 500 }
    );
  }
}

// ─── GET /api/dealers/apply — tüm başvuruları listele (admin) ─────────────────
export async function GET(req: NextRequest) {
  // Basit API key koruması — production'da JWT / NextAuth ile değiştir
  const apiKey = req.headers.get("x-api-key");
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ success: false, message: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const client = getClient();
    await client.connect();
    const applications = await getDB()
      .collection(COLLECTION)
      .find({})
      .sort({ appliedAt: -1 })
      .toArray();

    return NextResponse.json({ success: true, data: applications });
  } catch (error) {
    console.error("[/api/dealers/apply GET] Hata:", error);
    return NextResponse.json(
      { success: false, message: "Sunucu hatası." },
      { status: 500 }
    );
  }
}
