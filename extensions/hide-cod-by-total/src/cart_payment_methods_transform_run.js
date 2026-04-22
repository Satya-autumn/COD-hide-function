export function cartPaymentMethodsTransformRun(input) {
  const total = Number(input?.cart?.cost?.totalAmount?.amount ?? 0);

  if (!Number.isFinite(total)) {
    return { operations: [] };
  }

  const operations = [];

  if (total > 999) {
    for (const method of input.paymentMethods ?? []) {
      const name = String(method?.name ?? "").toLowerCase().trim();

      if (name === "cash on delivery (cod)") {
        operations.push({
          paymentMethodHide: {
            paymentMethodId: method.id,
          },
        });
      }
    }
  }

  return { operations };
}