export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface CouponCase {
  name: string;
  code: string;
  type: string;
  value: number;
  minOrderAmount: number;
  expectedMessage: string;
  expectedTotal?: number;
}

interface UsersData {
  defaultPassword: string;
  invalidPassword: string;
  invalidEmail: string;
  admin: { email: string; password: string };
}

const users = require('./users.json') as UsersData;
const products = require('./products.json') as Product[];
const couponCases = require('./coupons.json') as CouponCase[];

export const API_URL = process.env.API_URL ?? 'http://localhost:3000';
export const ADMIN_URL = process.env.ADMIN_URL ?? 'http://localhost:5174';
export const DEFAULT_PASSWORD = users.defaultPassword;
export const INVALID_PASSWORD = users.invalidPassword;
export const INVALID_EMAIL = users.invalidEmail;
export const ADMIN_CREDENTIALS = users.admin;

export const PRODUCTS = products;
export const IPHONE = products.find((product) => product.id === 1)!;
export const AIRPODS = products.find((product) => product.id === 4)!;

export const COUPON_CASES = couponCases;
export const SAVE10 = couponCases.find((coupon) => coupon.code === 'SAVE10')!;
export const BIGBUY = couponCases.find((coupon) => coupon.code === 'BIGBUY')!;

export const CART_TOTAL = IPHONE.price + AIRPODS.price;
export const SAVE10_TOTAL = SAVE10.expectedTotal ?? CART_TOTAL - (CART_TOTAL * SAVE10.value) / 100;
export const BIGBUY_TOTAL = BIGBUY.expectedTotal ?? CART_TOTAL - BIGBUY.value;

export const SEARCH_KEYWORD = 'iPhone';
export const XSS_PAYLOAD = '<img src=x onerror=alert("XSS")>';
export const SHIPPING_ADDRESS = 'x';
export const TAMPERED_TOTAL = 1;
export const BIGBUY_BELOW_MIN_TOTAL = 400_000;

export const LOCKOUT = {
  attempts: 3,
  waitMs: 31_000,
  testTimeoutMs: 90_000,
};

export const SCENARIO = {
  timeoutMs: 120_000,
};

export const DEFAULT_THROTTLE_MS = 300;

export const TEXT = {
  searchResultPrefix: 'Kết quả tìm kiếm cho:',
  couponBelowMin: 'Đơn hàng chưa đủ giá trị tối thiểu',
  couponAlreadyUsed: 'Bạn đã sử dụng mã này',
};

const vnd = new Intl.NumberFormat('vi-VN');

export function formatVnd(amount: number): string {
  return `${vnd.format(amount)} ₫`;
}
