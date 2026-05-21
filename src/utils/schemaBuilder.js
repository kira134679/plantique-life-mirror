import { deliveryOptions, invoiceOptions, paymentOptions } from '@/const/guestConst';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// 表單驗證規則
const baseSchema = {
  // 運送方式
  delivery: z.enum(deliveryOptions, {
    error: issue => (issue.code === 'invalid_enum_value' ? '不支援此運送方式，請重新選擇' : '未選擇運送方式'),
  }),
  // 付款方式
  payment: z.object({
    method: z.enum(paymentOptions, {
      error: issue => (issue.code === 'invalid_enum_value' ? '不支援此付款方式，請重新選擇' : '未選擇付款方式'),
    }),
    details: {
      expirationDate: z
        .string()
        .min(1, '未輸入有效期限')
        .regex(/\d{2}\/\d{2}/, '有效期限輸入錯誤,'),
      cardNumber: z
        .string()
        .min(1, '未輸入信用卡號')
        .regex(/^\d{4}(?:-\d{4}){3}$/, '卡號輸入錯誤'),
      cvc: z.string().min(1, '未輸入末三碼').regex(/\d{3}/, '末三碼輸入錯誤'),
    },
  }),
  // 訂購人資訊
  // purchaser: {},
  purchaserName: z.string().min(1, '未輸入訂購人姓名').max(20, '訂購人姓名最長為 20'),
  purchaserPhone: z
    .string()
    .min(1, '未輸入訂購人電話')
    .regex(/^09\d{2}(?:-\d{3}){2}$/, '訂購人電話輸入錯誤'),
  purchaserEmail: z
    .string()
    .min(1, '未輸入訂購人電子郵件')
    .refine(val => z.email().safeParse(val).success, '訂購人電子郵件輸入錯誤'),
  // 收件人地址
  recipientAddress: z.string().min(1, '未輸入收件人地址'),
  // 發票類型
  invoice: z.enum(invoiceOptions, {
    error: issue => (issue.code === 'invalid_enum_value' ? '不支援此發票類型，請重新選擇' : '未選擇發票類型'),
  }),
  // 以下欄位預設不需要嚴格驗證，但需要包含在表單資料中
  // 注意：recipientName, recipientPhone, recipientEmail 在未勾選「同訂購人資訊」時，
  //      會被 recipientSchema 覆蓋為更嚴格的驗證規則
  recipientChecked: z.boolean(),
  recipientName: z.string(),
  recipientPhone: z.string(),
  recipientEmail: z.string(),
  message: z.string(),
};
// 收件人資訊 (姓名、電話、Email)，依照「同訂購人資訊」勾選狀態決定是否驗證
const recipientSchema = {
  recipientName: z.string().min(1, '未輸入收件人姓名').max(20, '收件人姓名長度為 20'),
  recipientPhone: z
    .string()
    .min(1, '未輸入收件人電話')
    .regex(/^09\d{2}(?:-\d{3}){2}$/, '收件人電話輸入錯誤'),
  recipientEmail: z
    .string()
    .min(1, '未輸入收件人電子郵件')
    .refine(val => z.email().safeParse(val).success, '收件人電子郵件輸入錯誤'),
};
// 信用卡資訊
// const creditCardSchema = {
//   cardNumber: z
//     .string()
//     .min(1, '未輸入信用卡號')
//     .regex(/^\d{4}(?:-\d{4}){3}$/, '卡號輸入錯誤'),
//   cardExp: z
//     .string()
//     .min(1, '未輸入有效期限')
//     .regex(/\d{2}\/\d{2}/, '有效期限輸入錯誤,'),
//   cardCvc: z.string().min(1, '未輸入末三碼').regex(/\d{3}/, '末三碼輸入錯誤'),
// };
// 手機條碼
const mobileBarcodeSchema = {
  mobileBarcode: z
    .string()
    .min(1, '未輸入手機條碼')
    .length(8, '手機條碼長度為 8')
    .regex(/^\/[0-9A-Z.\-+]{7}$/, '手機條碼輸入錯誤'),
};
// 統一編號
const ubnSchema = {
  ubn: z.string().min(1, '未輸入統一編號').regex(/\d{8}/, '統一編號輸入錯誤'),
};

export function schemaBuilder(values, context, options) {
  let schema = z.object(baseSchema);

  // 未勾選「同訂購人資訊」時，需要驗證收件人欄位
  if (!values.recipientChecked) {
    schema = schema.extend(recipientSchema);
  }
  // // 選擇信用卡付款時，需要驗證信用卡欄位
  // if (values.payment?.method === '信用卡一次付清') {
  //   schema = schema.extend(creditCardSchema);
  // }
  // 選擇不同發票類型時，需要驗證對應欄位
  if (values.invoice === '雲端載具') {
    schema = schema.extend(mobileBarcodeSchema);
  } else if (values.invoice === '統一編號') {
    schema = schema.extend(ubnSchema);
  }

  return zodResolver(schema)(values, context, options);
}
