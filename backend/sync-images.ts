import { PrismaClient } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import "dotenv/config";

const prisma = new PrismaClient();
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

async function uploadAndSync() {
  console.log("Iniciando sincronización de imágenes...");

  const filesToUpload = [
    { filename: "buzo-prueba.jpg", path: path.join(__dirname, "uploads", "buzo-prueba.jpg") },
    { filename: "iphone-prueba.jpg", path: path.join(__dirname, "uploads", "iphone-prueba.jpg") },
  ];

  const urlMap: Record<string, string> = {};

  for (const file of filesToUpload) {
    if (fs.existsSync(file.path)) {
      const buffer = fs.readFileSync(file.path);
      console.log(`Subiendo ${file.filename}...`);
      
      const { data, error } = await supabase.storage
        .from("products")
        .upload(`seed-${file.filename}`, buffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (error) {
        console.error(`Error subiendo ${file.filename}:`, error);
        continue;
      }

      const { data: publicUrlData } = supabase.storage
        .from("products")
        .getPublicUrl(`seed-${file.filename}`);
        
      urlMap[`/uploads/${file.filename}`] = publicUrlData.publicUrl;
      console.log(`✅ Subido: ${publicUrlData.publicUrl}`);
    } else {
      console.log(`❌ Archivo local no encontrado: ${file.path}`);
    }
  }

  console.log("Actualizando base de datos...");
  
  const products = await prisma.product.findMany();
  let updatedCount = 0;

  for (const product of products) {
    if (product.images && product.images.length > 0) {
      const newImages = product.images.map((imgUrl) => {
        return urlMap[imgUrl] || imgUrl;
      });
      
      // Check if they are different
      if (JSON.stringify(newImages) !== JSON.stringify(product.images)) {
        await prisma.product.update({
          where: { id: product.id },
          data: { images: newImages },
        });
        updatedCount++;
      }
    }
  }

  console.log(`✅ Se actualizaron las imágenes de ${updatedCount} productos.`);
}

uploadAndSync()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
