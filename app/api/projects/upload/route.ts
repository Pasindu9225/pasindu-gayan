import { NextResponse } from "next/server";
import { denyUnlessAdmin } from "@/lib/auth";
import { upload } from "@/lib/upload";

export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  try {
    const files = (await request.formData()).getAll("file");
    if (!files.length) return NextResponse.json({ error: "No files received" }, { status: 400 });
    const urls = await Promise.all(files.map((f) => upload(f, "image", { folder: "portfolio_projects" })));
    return NextResponse.json({ urls });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
