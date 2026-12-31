const WEIGHT_TIERS = [
  { from: 0, upTo: 5, base: 0, rate: 5000 },
  { from: 5, upTo: 15, base: 5 * 5000, rate: 4000 },
  { from: 15, upTo: Infinity, base: 5 * 5000 + 10 * 4000, rate: 3000 },
];

function priceByWeight(weightKg) {
  const tier = WEIGHT_TIERS.find((item) => weightKg <= item.upTo);
  return tier.base + (weightKg - tier.from) * tier.rate;
}

function calculatePrice(weightKg, serviceType, isMember, isHoliday) {
  let total = priceByWeight(weightKg);
  if (serviceType === 'express') {
    total = total * 1.5;
  }
  if (isMember === true && serviceType === 'standard') {
    total = total * 0.9;
  }
  if (isHoliday === true) {
    total = total * 1.2;
  }
  return Math.round(total);
}

function invoiceLine(order) {
  const weightKg = order.weightKg;
  const serviceType = order.type;
  const isMember = order.isMember;
  const isHoliday = order.isHoliday;
  let total = priceByWeight(weightKg);
  if (serviceType === 'express') {
    total = total * 1.5;
  }
  if (isMember === true && serviceType === 'standard') {
    total = total * 0.9;
  }
  if (isHoliday === true) {
    total = total * 1.2;
  }
  return {
    description: 'Giặt ' + serviceType + ' ' + weightKg + 'kg',
    amount: Math.round(total),
  };
}

export { calculatePrice, invoiceLine };
