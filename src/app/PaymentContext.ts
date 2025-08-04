import { PaymentProviderFactory } from "../core/PaymentProviderFactory";

export class PaymentContext {
  constructor(private factory: PaymentProviderFactory) {}

  processPayment(): void {
    const provider = this.factory.createPaymentProvider();
    provider.authorize(100);
    const transactionId = Math.random().toString(36).substring(2, 8);
    provider.capture(transactionId);
    provider.refund(transactionId);
  }
}