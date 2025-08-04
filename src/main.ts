import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";
import { PaymentContext } from "./app/PaymentContext";

const providerName = process.argv[2];

let factory;
switch (providerName) {
  case "stripe":
    factory = new StripeFactory();
    break;
  case "paypal":
    factory = new PaypalFactory();
    break;
  case "apple":
    factory = new AppleFactory();
    break;
  default:
    console.log("Invalid provider. Use: stripe | paypal | apple");
    process.exit(1);
}

const context = new PaymentContext(factory);
context.processPayment();