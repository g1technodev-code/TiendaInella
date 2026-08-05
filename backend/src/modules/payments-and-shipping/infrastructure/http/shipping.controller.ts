import { Request, Response } from "express";
import { CalculateShippingCostUseCase } from "../../use-cases/calculate-shipping-cost.use-case";
import { ShippingProviderAdapter } from "../gateways/shipping-provider.adapter";

const shippingProvider = new ShippingProviderAdapter();

const calculateShippingCost = new CalculateShippingCostUseCase(shippingProvider);

export class ShippingController {
  static async quote(req: Request, res: Response): Promise<void> {
    const quote = await calculateShippingCost.execute(req.body);
    res.json(quote);
  }
}
