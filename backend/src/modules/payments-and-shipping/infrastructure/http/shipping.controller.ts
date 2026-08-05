import { Request, Response } from "express";
import { CalculateShippingCostUseCase } from "../../use-cases/calculate-shipping-cost.use-case";
import { FakeShippingProviderAdapter } from "../gateways/fake-shipping-provider.adapter";

const shippingProvider = new FakeShippingProviderAdapter();

const calculateShippingCost = new CalculateShippingCostUseCase(shippingProvider);

export class ShippingController {
  static async quote(req: Request, res: Response): Promise<void> {
    const quote = await calculateShippingCost.execute(req.body);
    res.json(quote);
  }
}
