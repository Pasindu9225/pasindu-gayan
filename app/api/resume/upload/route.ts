import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { denyUnlessAdmin } from "@/lib/auth";
import prisma from "@/lib/db";
import { upload } from "@/lib/upload";

export async function POST(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  try {
    const file = (await request.formData()).get("file");
    const publicId = `resume_${Date.now()}`;
    const url = await upload(file, "pdf", {
      resource_type: "raw",
      folder: "portfolio_resume",
      public_id: publicId,
      format: "pdf",
    });
    await prisma.$transaction([
      prisma.resume.updateMany({ where: { isActive: true }, data: { isActive: false } }),
      prisma.resume.create({ data: { fileUrl: url, publicId, isActive: true } }),
    ]);
    revalidatePath("/");
    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
