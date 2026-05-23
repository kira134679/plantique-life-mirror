import { shippingOptions, paymentOptions } from '@/const/guestConst';
import { zodResolver } from '@hookform/resolvers/zod';
import { literal, z } from 'zod';

// 表單驗證規則
const baseSchema = {
  payment: z.object({
    method: z.enum(paymentOptions, {
      error: issue => (issue.code === 'invalid_enum_value' ? '不支援此付款方式，請重新選擇' : '未選擇付款方式'),
    }),
    details: z.object({
      expirationDate: z
        .string()
        .min(1, '未輸入有效期限')
        .regex(/\d{2}\/\d{2}/, '有效期限輸入錯誤,'),
      cardNumber: z
        .string()
        .min(1, '未輸入信用卡號')
        .regex(/^\d{4}(?:-\d{4}){3}$/, '卡號輸入錯誤'),
      cvc: z.string().min(1, '未輸入末三碼').regex(/\d{3}/, '末三碼輸入錯誤'),
    }),
  }),
  purchaser: z.object({
    name: z.string().min(1, '未輸入訂購人姓名').max(20, '訂購人姓名最長為 20'),
    email: z
      .string()
      .min(1, '未輸入訂購人電子郵件')
      .refine(val => z.email().safeParse(val).success, '訂購人電子郵件輸入錯誤'),
    phone: z
      .string()
      .min(1, '未輸入訂購人電話')
      .regex(/^09\d{2}(?:-\d{3}){2}$/, '訂購人電話輸入錯誤'),
    address: z.string().min(1, '未輸入訂購人地址'),
  }),
  recipient: z.object({
    name: z.string().min(1, '未輸入收件人姓名').max(20, '收件人姓名最長為 20'),
    email: z
      .string()
      .min(1, '未輸入收件人電子郵件')
      .refine(val => z.email().safeParse(val).success, '收件人電子郵件輸入錯誤'),
    phone: z
      .string()
      .min(1, '未輸入收件人電話')
      .regex(/^09\d{2}(?:-\d{3}){2}$/, '收件人電話輸入錯誤'),
    address: z.string().min(1, '未輸入收件人地址'),
  }),

  shipping: z.object({
    method: z.literal(shippingOptions, { error: '不支援的運送方式' }),
  }),

  receipt: z.discriminatedUnion(
    'type',
    [
      z.object({
        type: literal('personal'),
        details: z.discriminatedUnion('carrier', [
          z.object({ carrier: z.literal('none') }),
          z.object({
            carrier: z.literal('mobile'),
            mobileBarcode: z
              .string()
              .min(1, '未輸入手機條碼')
              .length(8, '手機條碼長度為 8')
              .regex(/^\/[0-9A-Z.\-+]{7}$/, '手機條碼輸入錯誤'),
          }),
        ]),
      }),
      z.object({
        type: literal('company'),
        details: z.object({
          ubn: z.string().min(1, '未輸入統一編號').regex(/\d{8}/, '統一編號輸入錯誤'),
          companyName: z.string().min(1, '未輸入公司名稱'),
        }),
      }),
    ],
    {
      error: issue => {
        if (issue.input?.type === '') return '未選擇發票類型';
      },
    },
  ),
};

export function schemaBuilder(values, context, options) {
  let schema = z.object(baseSchema);
  return zodResolver(schema)(values, context, options);
}
