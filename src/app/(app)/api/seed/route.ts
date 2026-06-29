import { getPayload } from "payload";
import configPromise from "@payload-config";
import { seed } from "@/seed";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const payload = await getPayload({ config: configPromise });
    await seed(payload);
    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
