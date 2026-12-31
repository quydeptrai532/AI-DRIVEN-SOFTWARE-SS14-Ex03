function calculatePrice(k, t, m, s) {
  let p = 0;
  if (k <= 5) {
    p = k * 5000;
  } else if (k <= 15) {
    p = 5 * 5000 + (k - 5) * 4000;
  } else {
    p = 5 * 5000 + 10 * 4000 + (k - 15) * 3000;
  }
  if (t == 'express') {
    p = p * 1.5;
  }
  if (m == true && t == 'standard') {
    p = p * 0.9;
  }
  if (s == true) {
    p = p * 1.2;
  }
  return Math.round(p);
}

function invoiceLine(order) {
  const k = order.weightKg;
  const t = order.type;
  const m = order.isMember;
  const s = order.isHoliday;
  let p = 0;
  if (k <= 5) {
    p = k * 5000;
  } else if (k <= 15) {
    p = 5 * 5000 + (k - 5) * 4000;
  } else {
    p = 5 * 5000 + 10 * 4000 + (k - 15) * 3000;
  }
  if (t == 'express') {
    p = p * 1.5;
  }
  if (m == true && t == 'standard') {
    p = p * 0.9;
  }
  if (s == true) {
    p = p * 1.2;
  }
  return { description: 'Giặt ' + t + ' ' + k + 'kg', amount: Math.round(p) };
}

export { calculatePrice, invoiceLine };
