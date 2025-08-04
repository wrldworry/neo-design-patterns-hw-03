
# neo-design-patterns-hw-03

## Опис
Імітаційна платіжна система з підтримкою Stripe, PayPal, ApplePay. Реалізовано через патерни **Factory Method** та **Abstract Factory**.

## Патерни
- Factory Method
- Abstract Factory

## Структура
- `src/core` — інтерфейси провайдерів та фабрик
- `src/providers` — реалізації провайдерів та фабрик (stripe, paypal, apple)
- `src/app/PaymentContext.ts` — обгортка для запуску сценарію
- `main.ts` — запуск з командного рядка

## Запуск
```bash
npx ts-node src/main.ts stripe
npx ts-node src/main.ts paypal
npx ts-node src/main.ts apple
```
