import { NextResponse } from "next/server";
import { denyUnlessAdmin } from "@/lib/auth";
import { upload } from "@/lib/upload";

export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  try {
    const file = (await request.formData()).get("file");
    return NextResponse.json({ url: await upload(file, "image", { folder: "portfolio_certificates" }) });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
