import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePrice, invoiceLine } from '../src/pricing.js';

const checkPrice = (cases) => {
  for (const [weightKg, type, isMember, isHoliday, expected] of cases) {
    assert.equal(
      calculatePrice(weightKg, type, isMember, isHoliday),
      expected,
      'calculatePrice(' + [weightKg, type, isMember, isHoliday].join(', ') + ')',
    );
  }
};

const checkInvoice = (cases) => {
  for (const [weightKg, type, isMember, isHoliday, expectedAmount] of cases) {
    const line = invoiceLine({ weightKg, type, isMember, isHoliday });
    assert.equal(
      line.amount,
      expectedAmount,
      'invoiceLine amount for ' + [weightKg, type, isMember, isHoliday].join(', '),
    );
    assert.equal(line.description, 'Giặt ' + type + ' ' + weightKg + 'kg');
  }
};

test('standard weight up to 5kg uses 5000 per kg', () => {
  checkPrice([
    [0, 'standard', false, false, 0],
    [1, 'standard', false, false, 5000],
    [2, 'standard', false, false, 10000],
    [3, 'standard', false, false, 15000],
    [4, 'standard', false, false, 20000],
    [5, 'standard', false, false, 25000],
  ]);
});

test('standard weight above 5kg and up to 15kg uses 4000 per extra kg', () => {
  checkPrice([
    [6, 'standard', false, false, 29000],
    [7, 'standard', false, false, 33000],
    [8, 'standard', false, false, 37000],
    [10, 'standard', false, false, 45000],
    [12, 'standard', false, false, 53000],
    [15, 'standard', false, false, 65000],
  ]);
});

test('standard weight above 15kg uses 3000 per extra kg', () => {
  checkPrice([
    [16, 'standard', false, false, 68000],
    [18, 'standard', false, false, 74000],
    [20, 'standard', false, false, 80000],
    [25, 'standard', false, false, 95000],
    [30, 'standard', false, false, 110000],
    [50, 'standard', false, false, 170000],
  ]);
});

test('express service multiplies the weight price by 1.5', () => {
  checkPrice([
    [1, 'express', false, false, 7500],
    [3, 'express', false, false, 22500],
    [5, 'express', false, false, 37500],
    [6, 'express', false, false, 43500],
    [10, 'express', false, false, 67500],
    [16, 'express', false, false, 102000],
    [20, 'express', false, false, 120000],
  ]);
});

test('member gets 10 percent off standard service', () => {
  checkPrice([
    [1, 'standard', true, false, 4500],
    [3, 'standard', true, false, 13500],
    [5, 'standard', true, false, 22500],
    [6, 'standard', true, false, 26100],
    [10, 'standard', true, false, 40500],
    [16, 'standard', true, false, 61200],
    [20, 'standard', true, false, 72000],
  ]);
});

test('locked quirk: member discount is ignored for express orders', () => {
  checkPrice([
    [1, 'express', true, false, 7500],
    [5, 'express', true, false, 37500],
    [10, 'express', true, false, 67500],
    [16, 'express', true, false, 102000],
    [20, 'express', true, false, 120000],
  ]);
});

test('holiday multiplies the price by 1.2', () => {
  checkPrice([
    [1, 'standard', false, true, 6000],
    [5, 'standard', false, true, 30000],
    [6, 'standard', false, true, 34800],
    [10, 'standard', false, true, 54000],
    [16, 'standard', false, true, 81600],
    [20, 'standard', false, true, 96000],
  ]);
});

test('express plus holiday applies both multipliers', () => {
  checkPrice([
    [1, 'express', false, true, 9000],
    [5, 'express', false, true, 45000],
    [6, 'express', false, true, 52200],
    [10, 'express', false, true, 81000],
    [16, 'express', false, true, 122400],
    [20, 'express', false, true, 144000],
  ]);
});

test('standard member plus holiday applies discount then surcharge', () => {
  checkPrice([
    [1, 'standard', true, true, 5400],
    [5, 'standard', true, true, 27000],
    [6, 'standard', true, true, 31320],
    [10, 'standard', true, true, 48600],
    [16, 'standard', true, true, 73440],
    [20, 'standard', true, true, 86400],
  ]);
});

test('locked quirk: negative weight is not rejected and yields a negative amount', () => {
  checkPrice([
    [-1, 'standard', false, false, -5000],
    [-2, 'standard', false, false, -10000],
    [-5, 'standard', false, false, -25000],
    [-10, 'standard', false, false, -50000],
    [-16, 'standard', false, false, -80000],
    [-100, 'standard', false, false, -500000],
  ]);
});

test('weight boundaries keep the lower tier inclusive', () => {
  checkPrice([
    [4.99, 'standard', false, false, 24950],
    [5, 'standard', false, false, 25000],
    [14.99, 'standard', false, false, 64960],
    [15, 'standard', false, false, 65000],
    [15.01, 'standard', false, false, 65030],
  ]);
});

test('invoiceLine charges standard orders like calculatePrice', () => {
  checkInvoice([
    [1, 'standard', false, false, 5000],
    [5, 'standard', false, false, 25000],
    [10, 'standard', false, false, 45000],
    [20, 'standard', false, false, 80000],
  ]);
});

test('invoiceLine charges express and keeps the member quirk', () => {
  checkInvoice([
    [1, 'express', false, false, 7500],
    [5, 'express', false, false, 37500],
    [10, 'express', false, false, 67500],
    [20, 'express', false, false, 120000],
  ]);
});

test('invoiceLine applies holiday surcharge', () => {
  checkInvoice([
    [1, 'standard', false, true, 6000],
    [5, 'standard', false, true, 30000],
    [10, 'standard', false, true, 54000],
    [20, 'standard', false, true, 96000],
  ]);
});

test('invoiceLine matches calculatePrice across a weight grid', () => {
  const cases = [
    [0, 'standard', false, false],
    [2.5, 'express', true, true],
    [6, 'standard', true, true],
    [10, 'express', false, true],
    [15, 'standard', false, false],
  ];
  for (const [weightKg, type, isMember, isHoliday] of cases) {
    const line = invoiceLine({ weightKg, type, isMember, isHoliday });
    assert.equal(line.amount, calculatePrice(weightKg, type, isMember, isHoliday));
  }
});
