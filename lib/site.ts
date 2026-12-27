import prisma from "./db";
import { mergeProjects, safe } from "@/content/projects";
import { profile } from "@/content/profile";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pasindu-gayan.vercel.app";

async function orElse<T>(query: Promise<T>, fallback: T) {
  try {
    return await query;
  } catch (error) {
    console.error("Database read failed, showing built-in content:", error);
    return fallback;
  }
}

export async function loadSite() {
  const [rows, certificates, resume] = await Promise.all([
    orElse(prisma.project.findMany({ orderBy: { createdAt: "desc" } }), []),
    orElse(prisma.certificate.findMany({ orderBy: { issuedAt: "desc" } }), []),
    orElse(prisma.resume.findFirst({ where: { isActive: true }, orderBy: { updatedAt: "desc" } }), null),
  ]);
  return {
    projects: mergeProjects(rows),
    certificates: certificates.map((c) => ({ title: c.title.trim(), issuer: c.issuer.trim(), link: safe(c.verifyLink ?? undefined) })),
    resume: resume?.fileUrl ?? profile.resume,
  };
}
