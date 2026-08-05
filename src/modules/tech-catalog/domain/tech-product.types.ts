export type IphoneStorage = "64GB" | "128GB" | "256GB" | "512GB" | "1TB";

export type IphoneColor = string;

export type DeviceCondition = "new" | "grade-a" | "grade-b" | "grade-c" | "refurbished";

export interface BatteryHealth {
  percentage: number; // 0-100
  cycleCount?: number;
}

export interface TechUnit {
  id: string;
  imei: string;
  serialNumber: string;
  storage: IphoneStorage;
  color: IphoneColor;
  condition: DeviceCondition;
  batteryHealth: BatteryHealth;
  stock: number;
  sku: string;
}

export interface CreateTechProductInput {
  name: string;
  description: string;
  model: string; // e.g. "iPhone 15 Pro"
  price: number;
  units: Omit<TechUnit, "id">[];
}
