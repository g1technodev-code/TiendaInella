import bcrypt from "bcrypt";
import { PrismaClient, ProductType, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function seedApparel() {
  const products = [
    {
      name: "Remera Oversize Algodón",
      description: "Remera de corte oversize en algodón peinado 24/1, ideal para uso diario.",
      price: 14999,
      images: ["/uploads/seed-remera-oversize.svg"],
      materials: ["Algodón 100%"],
      sizeGuide: [
        { size: "S", chestCm: 104, lengthCm: 68 },
        { size: "M", chestCm: 110, lengthCm: 70 },
        { size: "L", chestCm: 116, lengthCm: 72 },
      ],
      variants: [
        { sku: "ROV-S-BLK", price: 14999, stock: 12, attributes: { size: "S", color: "Negro", hexColor: "#111111", composition: "100% algodón", gender: "UNISEX" } },
        { sku: "ROV-M-BLK", price: 14999, stock: 18, attributes: { size: "M", color: "Negro", hexColor: "#111111", composition: "100% algodón", gender: "UNISEX" } },
        { sku: "ROV-L-WHT", price: 14999, stock: 9, attributes: { size: "L", color: "Blanco", hexColor: "#f5f5f5", composition: "100% algodón", gender: "UNISEX" } },
      ],
    },
    {
      name: "Buzo Canguro Frisa",
      description: "Buzo canguro con capucha, frisa interior y bolsillo canguro.",
      price: 27999,
      images: ["/uploads/seed-buzo-canguro.svg"],
      materials: ["Algodón 80%", "Poliéster 20%"],
      sizeGuide: [
        { size: "M", chestCm: 112, lengthCm: 66 },
        { size: "L", chestCm: 118, lengthCm: 68 },
        { size: "XL", chestCm: 124, lengthCm: 70 },
      ],
      variants: [
        { sku: "BCF-M-GRY", price: 27999, stock: 15, attributes: { size: "M", color: "Gris melange", hexColor: "#9ca3af", composition: "80% algodón / 20% poliéster", gender: "UNISEX" } },
        { sku: "BCF-L-GRY", price: 27999, stock: 11, attributes: { size: "L", color: "Gris melange", hexColor: "#9ca3af", composition: "80% algodón / 20% poliéster", gender: "UNISEX" } },
        { sku: "BCF-XL-GRN", price: 27999, stock: 6, attributes: { size: "XL", color: "Verde militar", hexColor: "#4b5320", composition: "80% algodón / 20% poliéster", gender: "MALE" } },
      ],
    },
    {
      name: "Campera Rompeviento",
      description: "Campera liviana impermeable con capucha plegable, ideal para media estación.",
      price: 34999,
      images: ["/uploads/seed-campera-rompeviento.svg"],
      materials: ["Poliéster 100%"],
      sizeGuide: [
        { size: "S", chestCm: 100, lengthCm: 64 },
        { size: "M", chestCm: 106, lengthCm: 66 },
        { size: "L", chestCm: 112, lengthCm: 68 },
      ],
      variants: [
        { sku: "CRV-S-BLU", price: 34999, stock: 8, attributes: { size: "S", color: "Azul", hexColor: "#1d4ed8", composition: "100% poliéster", gender: "FEMALE" } },
        { sku: "CRV-M-BLU", price: 34999, stock: 10, attributes: { size: "M", color: "Azul", hexColor: "#1d4ed8", composition: "100% poliéster", gender: "UNISEX" } },
        { sku: "CRV-L-BLK", price: 34999, stock: 7, attributes: { size: "L", color: "Negro", hexColor: "#111111", composition: "100% poliéster", gender: "UNISEX" } },
      ],
    },
    {
      name: "Jean Slim Fit",
      description: "Jean de corte slim con elastano para mayor comodidad.",
      price: 32999,
      images: ["/uploads/seed-jean-slim.svg"],
      materials: ["Algodón 98%", "Elastano 2%"],
      sizeGuide: [
        { size: "S", waistCm: 76, hipCm: 96, lengthCm: 100 },
        { size: "M", waistCm: 80, hipCm: 100, lengthCm: 102 },
        { size: "L", waistCm: 84, hipCm: 104, lengthCm: 104 },
      ],
      variants: [
        { sku: "JSF-38-BLU", price: 32999, stock: 14, attributes: { size: "S", color: "Azul oscuro", hexColor: "#1e3a5f", composition: "98% algodón / 2% elastano", gender: "MALE" } },
        { sku: "JSF-40-BLU", price: 32999, stock: 16, attributes: { size: "M", color: "Azul oscuro", hexColor: "#1e3a5f", composition: "98% algodón / 2% elastano", gender: "MALE" } },
        { sku: "JSF-42-BLK", price: 32999, stock: 5, attributes: { size: "L", color: "Negro", hexColor: "#111111", composition: "98% algodón / 2% elastano", gender: "MALE" } },
      ],
    },
  ];

  for (const product of products) {
    const slug = product.name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    await prisma.product.create({
      data: {
        title: product.name,
        slug,
        description: product.description,
        type: ProductType.APPAREL,
        basePrice: product.price,
        attributes: { materials: product.materials, sizeGuide: product.sizeGuide },
        images: product.images,
        variants: { create: product.variants },
      },
    });
  }
}

async function seedTech() {
  const products = [
    {
      name: "iPhone 13",
      model: "iPhone 13",
      description: 'iPhone 13 con chip A15 Bionic, pantalla Super Retina XDR de 6.1".',
      price: 599999,
      images: ["/uploads/seed-iphone-13.svg"],
      variants: [
        { sku: "IP13-128-BLU", imei: "352000111111111", price: 599999, stock: 7, attributes: { storage: "128GB", color: "Azul", condition: "GRADE_A", batteryHealthPercentage: 88, includesBox: true, warrantyMonths: 6 } },
        { sku: "IP13-256-MID", imei: "352000111111112", price: 679999, stock: 4, attributes: { storage: "256GB", color: "Medianoche", condition: "GRADE_B", batteryHealthPercentage: 82, includesBox: false, warrantyMonths: 3 } },
      ],
    },
    {
      name: "iPhone 14",
      model: "iPhone 14",
      description: "iPhone 14 con chip A15 Bionic mejorado y sistema de cámaras avanzado.",
      price: 749999,
      images: ["/uploads/seed-iphone-14.svg"],
      variants: [
        { sku: "IP14-128-BLK", imei: "352000111111113", price: 749999, stock: 9, attributes: { storage: "128GB", color: "Negro", condition: "GRADE_A", batteryHealthPercentage: 91, includesBox: true, warrantyMonths: 6 } },
        { sku: "IP14-256-BLU", imei: "352000111111114", price: 849999, stock: 5, attributes: { storage: "256GB", color: "Azul", condition: "NEW", batteryHealthPercentage: 100, includesBox: true, warrantyMonths: 12 } },
      ],
    },
    {
      name: "iPhone 15",
      model: "iPhone 15",
      description: "iPhone 15 con Dynamic Island, cámara de 48MP y conector USB-C.",
      price: 999999,
      images: ["/uploads/seed-iphone-15.svg"],
      variants: [
        { sku: "IP15-128-PNK", imei: "352000111111115", price: 999999, stock: 10, attributes: { storage: "128GB", color: "Rosa", condition: "NEW", batteryHealthPercentage: 100, includesBox: true, warrantyMonths: 12 } },
        { sku: "IP15-256-BLK", imei: "352000111111116", price: 1099999, stock: 6, attributes: { storage: "256GB", color: "Negro", condition: "NEW", batteryHealthPercentage: 100, includesBox: true, warrantyMonths: 12 } },
        { sku: "IP15-512-GRN", imei: "352000111111117", price: 1249999, stock: 3, attributes: { storage: "512GB", color: "Verde", condition: "GRADE_A", batteryHealthPercentage: 93, includesBox: true, warrantyMonths: 6 } },
      ],
    },
    {
      name: "iPhone 15 Pro",
      model: "iPhone 15 Pro",
      description: "iPhone 15 Pro con chasis de titanio, chip A17 Pro y zoom óptico 3x.",
      price: 1399999,
      images: ["/uploads/seed-iphone-15-pro.svg"],
      variants: [
        { sku: "IP15P-256-TIT", imei: "352000111111118", price: 1399999, stock: 8, attributes: { storage: "256GB", color: "Titanio natural", condition: "NEW", batteryHealthPercentage: 100, includesBox: true, warrantyMonths: 12 } },
        { sku: "IP15P-512-BLU", imei: "352000111111119", price: 1599999, stock: 4, attributes: { storage: "512GB", color: "Titanio azul", condition: "NEW", batteryHealthPercentage: 100, includesBox: true, warrantyMonths: 12 } },
        { sku: "IP15P-1TB-WHT", imei: "352000111111120", price: 1699999, stock: 2, attributes: { storage: "1TB", color: "Titanio blanco", condition: "GRADE_A", batteryHealthPercentage: 96, includesBox: true, warrantyMonths: 6 } },
      ],
    },
  ];

  for (const product of products) {
    const slug = product.name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    await prisma.product.create({
      data: {
        title: product.name,
        slug,
        description: product.description,
        type: ProductType.TECH_IPHONE,
        basePrice: product.price,
        attributes: { model: product.model },
        images: product.images,
        variants: { create: product.variants },
      },
    });
  }
}

async function seedAdminUser() {
  const email = "admin@tiendainella.com";
  const passwordHash = await bcrypt.hash("admin123456", 10);

  await prisma.user.create({
    data: { email, passwordHash, fullName: "Admin Inella", role: Role.ADMIN },
  });

  console.log(`Seeded dev admin user: ${email} / admin123456 (change or remove in a real deployment)`);
}

async function main() {
  const existingProducts = await prisma.product.count();
  if (existingProducts > 0) {
    console.log("Products already seeded, skipping catalog seed.");
  } else {
    await seedApparel();
    await seedTech();
    console.log("Seeded apparel and tech catalog.");
  }

  const existingAdmin = await prisma.user.findUnique({ where: { email: "admin@tiendainella.com" } });
  if (existingAdmin) {
    console.log("Admin user already exists, skipping.");
  } else {
    await seedAdminUser();
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
