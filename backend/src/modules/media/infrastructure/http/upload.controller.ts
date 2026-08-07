import { Request, Response } from "express";
import { ValidationError } from "../../../../shared/errors/app-error";
import { createClient } from "@supabase/supabase-js";
import { env } from "../../../../config/env";
import path from "path";
import { randomUUID } from "crypto";

const supabase = createClient(env.supabase.url, env.supabase.key);

export class UploadController {
  static async uploadImage(req: Request, res: Response): Promise<void> {
    if (!req.file) {
      throw new ValidationError("No image file was provided");
    }

    if (!env.supabase.url || !env.supabase.key) {
      throw new Error("Supabase credentials are not configured");
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const filename = `${randomUUID()}${ext}`;

    const { data, error } = await supabase.storage
      .from("products")
      .upload(filename, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new Error(`Failed to upload to Supabase: ${error.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("products")
      .getPublicUrl(filename);

    res.status(201).json({ url: publicUrlData.publicUrl });
  }
}
