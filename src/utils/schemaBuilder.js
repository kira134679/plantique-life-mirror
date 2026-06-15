import {
  CARRIER_OPTIONS,
  ORDER_MESSAGE_MAX_LENGTH,
  PAYMENT_METHODS,
  RECEIPT_OPTIONS,
  shippingOptions,
} from '@/const/guestConst';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const ExpirationDateSchema = z
  .string()
  .min(1, '未輸入有效期限')
  .regex(/^\d{2}\/\d{2}$/, '有效期限輸入錯誤');

const CreditCardNumberSchema = z
  .string()
  .min(1, '未輸入信用卡號')
  .regex(/^\d{4}(?:-\d{4}){3}$/, '卡號輸入錯誤');

const SecurityCodeSchema = z
  .string()
  .min(1, '未輸入安全碼')
  .regex(/^\d{3}$/, '安全碼輸入錯誤');

const creditCardPaymentSchema = z.object({
  method: z.literal(PAYMENT_METHODS.CREDIT_CARD),
  details: z.object({
    expirationDate: ExpirationDateSchema,
    cardNumber: CreditCardNumberSchema,
    securityCode: SecurityCodeSchema,
  }),
});

const PaymentMethodSchema = z.discriminatedUnion('method', [creditCardPaymentSchema], { error: '不支援的付款方式' });

const PersonNameSchema = z.string().min(1, '未輸入姓名').max(20, '姓名最長為 20');

const EmailSchema = z
  .string()
  .min(1, '請輸入 email')
  .pipe(z.email({ error: '請輸入有效的 email（例如：name@example.com）' }));

const PhoneSchema = z
  .string()
  .min(1, '未輸入電話')
  .regex(/^09\d{2}(?:-\d{3}){2}$/, '電話輸入錯誤');

const AddressSchema = z.string().min(1, '未輸入地址');

const ContactSchema = z.object({
  name: PersonNameSchema,
  phone: PhoneSchema,
  address: AddressSchema,
});

const ShippingSchema = z.object({
  method: z.enum(
    shippingOptions.map(opt => opt.value),
    { error: '不支援的運送方式' },
  ),
});

const BillingBaseSchema = z.object({
  isSameAsRecipient: z.boolean(),
});

const BillingWithContactSchema = BillingBaseSchema.safeExtend(ContactSchema.shape);

const NoCarrierSchema = z.object({ carrier: z.literal(CARRIER_OPTIONS.NONE) });

const MobileBarcodeSchema = z
  .string()
  .min(1, '未輸入手機條碼')
  .length(8, '手機條碼長度為 8')
  .regex(/^\/[0-9A-Z.\-+]{7}$/, '手機條碼輸入錯誤');

const DigitalCarrierSchema = z.object({
  carrier: z.literal(CARRIER_OPTIONS.MOBILE),
  mobileBarcode: MobileBarcodeSchema,
});

const IndividualTypeReceiptSchema = z.object({
  type: z.literal(RECEIPT_OPTIONS.INDIVIDUAL),
  details: z.discriminatedUnion('carrier', [NoCarrierSchema, DigitalCarrierSchema]),
});

const CompanyTypeReceiptSchema = z.object({
  type: z.literal(RECEIPT_OPTIONS.COMPANY),
  details: z.object({
    ubn: z
      .string()
      .min(1, '未輸入統一編號')
      .regex(/^\d{8}$/, '統一編號輸入錯誤'),
    companyName: z.string().min(1, '未輸入公司名稱'),
  }),
});

const ReceiptSchema = z.discriminatedUnion('type', [IndividualTypeReceiptSchema, CompanyTypeReceiptSchema], {
  error: '不支援的發票類型',
});

const OrderContactSchema = z.object({
  email: EmailSchema,
});

const OrderMessageSchema = z
  .string()
  .max(ORDER_MESSAGE_MAX_LENGTH, `最長為 ${ORDER_MESSAGE_MAX_LENGTH} 個字元`)
  .transform(val => val.trim())
  .refine(val => !/[<>"&]/.test(val), { error: '包含不允許的特殊字元' })
  .refine(val => !/(\r?\n){3,}/.test(val), { error: '不允許大量連續換行' });

const BaseSchema = z.object({
  orderContact: OrderContactSchema,
  payment: PaymentMethodSchema,
  recipient: ContactSchema,
  shipping: ShippingSchema,
  billing: BillingBaseSchema,
  receipt: ReceiptSchema,
  message: OrderMessageSchema,
});

export function schemaBuilder(values, context, options) {
  let schema = BaseSchema;

  if (values.billing?.isSameAsRecipient === false) {
    schema = schema.safeExtend({
      billing: BillingWithContactSchema,
    });
  }

  return zodResolver(schema)(values, context, options);
}
