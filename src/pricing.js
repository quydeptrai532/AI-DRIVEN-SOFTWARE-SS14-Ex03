function calculatePrice(weightKg, serviceType, isMember, isHoliday) {
  let p = 0;
  if (weightKg <= 5) {
    p = weightKg * 5000;
  } else if (weightKg <= 15) {
    p = 5 * 5000 + (weightKg - 5) * 4000;
  } else {
    p = 5 * 5000 + 10 * 4000 + (weightKg - 15) * 3000;
  }
  if (serviceType === 'express') {
    p = p * 1.5;
  }
  if (isMember === true && serviceType === 'standard') {
    p = p * 0.9;
  }
  if (isHoliday === true) {
    p = p * 1.2;
  }
  return Math.round(p);
}

function invoiceLine(order) {
  const weightKg = order.weightKg;
  const serviceType = order.type;
  const isMember = order.isMember;
  const isHoliday = order.isHoliday;
  let p = 0;
  if (weightKg <= 5) {
    p = weightKg * 5000;
  } else if (weightKg <= 15) {
    p = 5 * 5000 + (weightKg - 5) * 4000;
  } else {
    p = 5 * 5000 + 10 * 4000 + (weightKg - 15) * 3000;
  }
  if (serviceType === 'express') {
    p = p * 1.5;
  }
  if (isMember === true && serviceType === 'standard') {
    p = p * 0.9;
  }
  if (isHoliday === true) {
    p = p * 1.2;
  }
  return {
    description: 'Giặt ' + serviceType + ' ' + weightKg + 'kg',
    amount: Math.round(p),
  };
}

export { calculatePrice, invoiceLine };
