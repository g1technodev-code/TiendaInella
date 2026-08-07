"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ApparelGender, ApparelProduct, ApparelSize, SizeGuideEntry } from "../../lib/types/apparel";
import { createApparelProduct, updateApparelProduct } from "../../lib/api/apparel";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../form-field";
import { ErrorBanner } from "../error-banner";
import { ImageUploader } from "./image-uploader";
import { ApiError } from "../../lib/api/client";
import { Button } from "../ui/button";

const SIZES: ApparelSize[] = ["XS", "S", "M", "L", "XL", "XXL"];
const GENDERS: ApparelGender[] = ["MALE", "FEMALE", "UNISEX", "KIDS"];

interface VariantRow {
  sku: string;
  size: ApparelSize;
  color: string;
  hexColor: string;
  composition: string;
  gender: ApparelGender;
  price: string;
  stock: string;
}

function emptyVariant(): VariantRow {
  return {
    sku: "",
    size: "M",
    color: "",
    hexColor: "#000000",
    composition: "",
    gender: "UNISEX",
    price: "",
    stock: "",
  };
}

const inputClass = "rounded-lg border border-[#333333] bg-[#181818] px-3 py-2 text-xs font-semibold text-white placeholder:text-neutral-500 outline-none focus:border-neutral-400";

interface ApparelProductFormProps {
  productId?: string;
  initialProduct?: ApparelProduct;
}

export function ApparelProductForm({ productId, initialProduct }: ApparelProductFormProps) {
  const router = useRouter();
  const token = useSessionStore((state) => state.token);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [description, setDescription] = useState(initialProduct?.description ?? "");
  const [price, setPrice] = useState(initialProduct ? String(initialProduct.price) : "");
  const [materials, setMaterials] = useState(initialProduct?.materials.join(", ") ?? "");
  const [images, setImages] = useState<string[]>(initialProduct?.images ?? []);
  const [sizeGuide, setSizeGuide] = useState<SizeGuideEntry[]>(initialProduct?.sizeGuide ?? []);
  const [variants, setVariants] = useState<VariantRow[]>(
    initialProduct
      ? initialProduct.variants.map((v) => ({
          sku: v.sku,
          size: v.attributes.size,
          color: v.attributes.color,
          hexColor: v.attributes.hexColor,
          composition: v.attributes.composition,
          gender: v.attributes.gender,
          price: String(v.price),
          stock: String(v.stock),
        }))
      : [emptyVariant()]
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateVariant(index: number, patch: Partial<VariantRow>) {
    setVariants((prev) => prev.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  function addVariant() {
    setVariants((prev) => [...prev, emptyVariant()]);
  }

  function removeVariant(index: number) {
    setVariants((prev) => prev.filter((_, i) => i !== index));
  }

  function addSizeGuideRow() {
    setSizeGuide((prev) => [...prev, { size: "M" }]);
  }

  function updateSizeGuideRow(index: number, patch: Partial<SizeGuideEntry>) {
    setSizeGuide((prev) => prev.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  function removeSizeGuideRow(index: number) {
    setSizeGuide((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        name,
        description,
        price: Number(price),
        materials: materials
          .split(",")
          .map((m) => m.trim())
          .filter(Boolean),
        sizeGuide,
        images,
        variants: variants.map((v) => ({
          sku: v.sku,
          attributes: {
            size: v.size,
            color: v.color,
            hexColor: v.hexColor,
            composition: v.composition,
            gender: v.gender,
          },
          price: Number(v.price),
          stock: Number(v.stock),
        })),
      };

      if (productId) {
        await updateApparelProduct(productId, payload, token);
      } else {
        await createApparelProduct(payload, token);
      }
      router.push("/admin/productos");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No pudimos guardar el producto.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!token) return null;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {error && <ErrorBanner message={error} />}

      <div className="grid gap-4 rounded-xl border border-[#202020] bg-[#111111] p-6 shadow-md">
        <h2 className="font-bold text-white text-sm border-b border-[#181818] pb-3">Datos Generales del Producto</h2>
        <FormField id="name" label="Nombre" value={name} onChange={(e) => setName(e.target.value)} required />
        <FormField
          id="description"
          label="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="price"
            label="Precio Base"
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <FormField
            id="materials"
            label="Materiales (separados por coma)"
            value={materials}
            onChange={(e) => setMaterials(e.target.value)}
          />
        </div>
        <ImageUploader images={images} onChange={setImages} token={token} />
      </div>

      <div className="rounded-xl border border-[#202020] bg-[#111111] p-6 shadow-md">
        <div className="flex items-center justify-between border-b border-[#181818] pb-3">
          <h2 className="font-bold text-white text-sm">Guía de Talles</h2>
          <button type="button" onClick={addSizeGuideRow} className="text-xs font-semibold text-neutral-300 hover:text-white underline">
            + Agregar fila
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {sizeGuide.map((row, index) => (
            <div key={index} className="grid grid-cols-6 items-end gap-2">
              <select
                value={row.size}
                onChange={(e) => updateSizeGuideRow(index, { size: e.target.value as ApparelSize })}
                className={inputClass}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                placeholder="Pecho cm"
                type="number"
                value={row.chestCm ?? ""}
                onChange={(e) =>
                  updateSizeGuideRow(index, { chestCm: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClass}
              />
              <input
                placeholder="Cintura cm"
                type="number"
                value={row.waistCm ?? ""}
                onChange={(e) =>
                  updateSizeGuideRow(index, { waistCm: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClass}
              />
              <input
                placeholder="Cadera cm"
                type="number"
                value={row.hipCm ?? ""}
                onChange={(e) =>
                  updateSizeGuideRow(index, { hipCm: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClass}
              />
              <input
                placeholder="Largo cm"
                type="number"
                value={row.lengthCm ?? ""}
                onChange={(e) =>
                  updateSizeGuideRow(index, { lengthCm: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => removeSizeGuideRow(index)}
                className="text-xs font-semibold text-rose-400 hover:underline"
              >
                Quitar
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#202020] bg-[#111111] p-6 shadow-md">
        <div className="flex items-center justify-between border-b border-[#181818] pb-3">
          <h2 className="font-bold text-white text-sm">Variantes (SKU, Talle, Color, Stock)</h2>
          <button type="button" onClick={addVariant} className="text-xs font-semibold text-neutral-300 hover:text-white underline">
            + Agregar variante
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-4">
          {variants.map((variant, index) => (
            <div key={index} className="grid grid-cols-2 gap-3 rounded-lg border border-[#202020] bg-[#181818] p-3 sm:grid-cols-4">
              <input
                placeholder="SKU"
                value={variant.sku}
                onChange={(e) => updateVariant(index, { sku: e.target.value })}
                className={inputClass}
                required
              />
              <select
                value={variant.size}
                onChange={(e) => updateVariant(index, { size: e.target.value as ApparelSize })}
                className={inputClass}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                placeholder="Color"
                value={variant.color}
                onChange={(e) => updateVariant(index, { color: e.target.value })}
                className={inputClass}
                required
              />
              <input
                type="color"
                value={variant.hexColor}
                onChange={(e) => updateVariant(index, { hexColor: e.target.value })}
                className="h-9 w-full rounded-lg border border-[#333333] bg-[#181818] cursor-pointer"
              />
              <input
                placeholder="Composición"
                value={variant.composition}
                onChange={(e) => updateVariant(index, { composition: e.target.value })}
                className={`${inputClass} sm:col-span-2`}
                required
              />
              <select
                value={variant.gender}
                onChange={(e) => updateVariant(index, { gender: e.target.value as ApparelGender })}
                className={inputClass}
              >
                {GENDERS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <input
                placeholder="Precio"
                type="number"
                min="0"
                value={variant.price}
                onChange={(e) => updateVariant(index, { price: e.target.value })}
                className={inputClass}
                required
              />
              <input
                placeholder="Stock"
                type="number"
                min="0"
                value={variant.stock}
                onChange={(e) => updateVariant(index, { stock: e.target.value })}
                className={inputClass}
                required
              />
              <button
                type="button"
                onClick={() => removeVariant(index)}
                className="text-xs font-semibold text-rose-400 hover:underline"
              >
                Quitar variante
              </button>
            </div>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        isLoading={submitting}
        className="w-full font-bold bg-white text-black hover:bg-neutral-200 py-3"
      >
        {submitting ? "Guardando..." : productId ? "Guardar cambios" : "Crear producto"}
      </Button>
    </form>
  );
}
