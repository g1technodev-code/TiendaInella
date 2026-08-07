"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { IPhoneCondition, IPhoneStorage, TechProduct } from "../../lib/types/tech";
import { createTechProduct, updateTechProduct } from "../../lib/api/tech";
import { useSessionStore } from "../../store/session-store";
import { FormField } from "../form-field";
import { ErrorBanner } from "../error-banner";
import { ImageUploader } from "./image-uploader";
import { ApiError } from "../../lib/api/client";
import { Button } from "../ui/button";

const STORAGES: IPhoneStorage[] = ["64GB", "128GB", "256GB", "512GB", "1TB"];
const CONDITIONS: IPhoneCondition[] = ["NEW", "GRADE_A", "GRADE_B", "GRADE_C"];

interface VariantRow {
  sku: string;
  imei: string;
  storage: IPhoneStorage;
  color: string;
  condition: IPhoneCondition;
  batteryHealthPercentage: string;
  includesBox: boolean;
  warrantyMonths: string;
  price: string;
  stock: string;
}

function emptyVariant(): VariantRow {
  return {
    sku: "",
    imei: "",
    storage: "128GB",
    color: "",
    condition: "NEW",
    batteryHealthPercentage: "100",
    includesBox: true,
    warrantyMonths: "12",
    price: "",
    stock: "",
  };
}

const inputClass = "rounded-lg border border-[#333333] bg-[#181818] px-3 py-2 text-xs font-semibold text-white placeholder:text-neutral-500 outline-none focus:border-neutral-400";

interface TechProductFormProps {
  productId?: string;
  initialProduct?: TechProduct;
}

export function TechProductForm({ productId, initialProduct }: TechProductFormProps) {
  const router = useRouter();
  const token = useSessionStore((state) => state.token);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [description, setDescription] = useState(initialProduct?.description ?? "");
  const [model, setModel] = useState(initialProduct?.model ?? "");
  const [price, setPrice] = useState(initialProduct ? String(initialProduct.price) : "");
  const [images, setImages] = useState<string[]>(initialProduct?.images ?? []);
  const [variants, setVariants] = useState<VariantRow[]>(
    initialProduct
      ? initialProduct.variants.map((v) => ({
          sku: v.sku,
          imei: v.imei,
          storage: v.attributes.storage,
          color: v.attributes.color,
          condition: v.attributes.condition,
          batteryHealthPercentage: String(v.attributes.batteryHealthPercentage),
          includesBox: v.attributes.includesBox,
          warrantyMonths: String(v.attributes.warrantyMonths),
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        name,
        description,
        model,
        price: Number(price),
        images,
        variants: variants.map((v) => ({
          sku: v.sku,
          imei: v.imei,
          attributes: {
            storage: v.storage,
            color: v.color,
            condition: v.condition,
            batteryHealthPercentage: Number(v.batteryHealthPercentage),
            includesBox: v.includesBox,
            warrantyMonths: Number(v.warrantyMonths),
          },
          price: Number(v.price),
          stock: Number(v.stock),
        })),
      };

      if (productId) {
        await updateTechProduct(productId, payload, token);
      } else {
        await createTechProduct(payload, token);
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
        <h2 className="font-bold text-white text-sm border-b border-[#181818] pb-3">Datos Generales del Producto Tech</h2>
        <FormField id="name" label="Nombre" value={name} onChange={(e) => setName(e.target.value)} required />
        <FormField
          id="description"
          label="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField id="model" label="Modelo (ej: iPhone 14)" value={model} onChange={(e) => setModel(e.target.value)} required />
          <FormField
            id="price"
            label="Precio Base"
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <ImageUploader images={images} onChange={setImages} token={token} />
      </div>

      <div className="rounded-xl border border-[#202020] bg-[#111111] p-6 shadow-md">
        <div className="flex items-center justify-between border-b border-[#181818] pb-3">
          <h2 className="font-bold text-white text-sm">Variantes (SKU, IMEI, Capacidad, Estado, Stock)</h2>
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
              <input
                placeholder="IMEI"
                value={variant.imei}
                onChange={(e) => updateVariant(index, { imei: e.target.value })}
                className={inputClass}
                required
              />
              <select
                value={variant.storage}
                onChange={(e) => updateVariant(index, { storage: e.target.value as IPhoneStorage })}
                className={inputClass}
              >
                {STORAGES.map((s) => (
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
              <select
                value={variant.condition}
                onChange={(e) => updateVariant(index, { condition: e.target.value as IPhoneCondition })}
                className={inputClass}
              >
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                placeholder="Batería %"
                type="number"
                min="0"
                max="100"
                value={variant.batteryHealthPercentage}
                onChange={(e) => updateVariant(index, { batteryHealthPercentage: e.target.value })}
                className={inputClass}
                required
              />
              <input
                placeholder="Garantía (meses)"
                type="number"
                min="0"
                value={variant.warrantyMonths}
                onChange={(e) => updateVariant(index, { warrantyMonths: e.target.value })}
                className={inputClass}
                required
              />
              <label className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={variant.includesBox}
                  onChange={(e) => updateVariant(index, { includesBox: e.target.checked })}
                  className="accent-white w-4 h-4"
                />
                Incluye caja
              </label>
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
