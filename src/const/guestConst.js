export const SHIPPING_OPTIONS = { HOME_DELIVERY: 'homeDelivery' };
export const shippingOptions = [{ label: '宅配', value: SHIPPING_OPTIONS.HOME_DELIVERY }];
export const PAYMENT_METHODS = { CREDIT_CARD: 'creditCard' };
export const paymentOptions = [{ label: '信用卡', value: PAYMENT_METHODS.CREDIT_CARD }];
export const RECEIPT_OPTIONS = { INDIVIDUAL: 'individual', COMPANY: 'company' };
export const receiptOptions = [
  { label: '二聯式發票(個人)', value: RECEIPT_OPTIONS.INDIVIDUAL },
  { label: '三聯式發票(公司)', value: RECEIPT_OPTIONS.COMPANY },
];
export const CARRIER_OPTIONS = { NONE: 'none', MOBILE: 'mobile' };
export const carrierOptions = [
  { label: '無載具', value: CARRIER_OPTIONS.NONE },
  { label: '手機載具條碼', value: CARRIER_OPTIONS.MOBILE },
];
export const ORDER_MESSAGE_MAX_LENGTH = 200;
export const HOME_DELIVERY_FEE = 120;
export const MIN_PRODUCT_PURCHASE_QTY = 1;
export const MAX_RECOMMEND_PRODUCTS_DISPLAY_COUNT = 4;
export const errorFocusOrder = [
  'orderContact.email',
  'recipient.name',
  'recipient.phone',
  'recipient.address',
  'shipping.method',

  'payment.details.cardNumber',
  'payment.details.expirationDate',
  'payment.details.securityCode',

  'billing.name',
  'billing.phone',
  'billing.address',

  'receipt.type',
  'receipt.details.mobileBarcode',
  'receipt.details.ubn',
  'receipt.details.companyName',
  'message',
];
