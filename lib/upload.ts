import cloudinary from "./cloudinary";
import type { UploadApiOptions } from "cloudinary";

const MB = 1024 * 1024;

/** Uploads one file to Cloudinary. Throws if the type or size is wrong. */
export async function upload(file: unknown, kind: "image" | "pdf", options: UploadApiOptions) {
  if (!(file instanceof File)) throw new Error("No file received");
  const typeOk = kind === "pdf" ? file.type === "application/pdf" : /^image\/(png|jpe?g|webp|avif|gif)$/.test(file.type);
  if (!typeOk || file.size > 5 * MB) throw new Error(`Send a ${kind} up to 5 MB`);
  const buffer = Buffer.from(await file.arrayBuffer());
  return new Promise<string>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => (result ? resolve(result.secure_url) : reject(error)))
      .end(buffer);
  });
}
