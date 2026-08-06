import { Request, Response } from "express";
import { ValidationError } from "../../../../shared/errors/app-error";

export class UploadController {
  static async uploadImage(req: Request, res: Response): Promise<void> {
    if (!req.file) {
      throw new ValidationError("No image file was provided");
    }

    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  }
}
