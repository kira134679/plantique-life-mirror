import { guestOrderApi, payApi } from '@/api';
import Button from '@/components/Button';
import {
  CARRIER_OPTIONS,
  errorFocusOrder,
  PAYMENT_METHODS,
  RECEIPT_OPTIONS,
  SHIPPING_OPTIONS,
} from '@/const/guestConst';
import { fetchCarts } from '@/slice/cartSlice';
import { schemaBuilder } from '@/utils/schemaBuilder';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import CartDetail from './CartDetail';
import OrderMessageSection from './OrderMessageSection';
import Test from './Test';
import TestPay from './TestPay';
import TestReceipt from './TestReceipt';

// 運費
const deliveryFee = 120;

const defaultCheckoutFormValues = {
  orderContact: {
    email: '',
  },
  payment: {
    method: PAYMENT_METHODS.CREDIT_CARD,
    details: {
      expirationDate: '',
      cardNumber: '',
      securityCode: '',
    },
  },
  billing: {
    isSameAsRecipient: true,
    name: '',
    phone: '',
    address: '',
  },
  recipient: {
    name: '',
    phone: '',
    address: '',
  },
  shipping: {
    method: SHIPPING_OPTIONS.HOME_DELIVERY,
  },
  receipt: {
    type: RECEIPT_OPTIONS.INDIVIDUAL,
    details: {
      carrier: CARRIER_OPTIONS.NONE,
      mobileBarcode: '',
      ubn: '',
      companyName: '',
    },
  },

  message: '',
};

function CheckoutForm({ handleSwitchStep, setOrderInfo }) {
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: (values, context, options) => schemaBuilder(values, context, options),
    mode: 'onChange',
    shouldFocusError: false,
    defaultValues: defaultCheckoutFormValues,
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    setFocus,
    reset,
    resetField,
    getValues,
  } = methods;

  // 監聽付款方式和發票類型，用來顯示 / 隱藏相關欄位
  const paymentMethod = useWatch({ control, name: 'payment.method' });

  const recipientEmail = useWatch({ control, name: 'orderContact.email' });

  const onError = () => {
    const firstErrorField = errorFocusOrder.find(path => getByPath(errors, path));

    if (firstErrorField) {
      setFocus(firstErrorField);
    }
  };

  const onSubmit = async () => {
    const formValues = getValues();
    const orderData = buildOrderData(formValues);

    try {
      const orderResponse = await guestOrderApi.createOrder(orderData);

      // 只有信用卡才呼叫付款 API
      // 使用獨立方法處理，確保即使付款失敗也不會中斷流程
      if (paymentMethod === '信用卡') {
        await processCreditCardPayment(orderResponse.orderId);
      }

      const orderInfo = buildOrderInfo(orderResponse, recipientEmail, paymentMethod);
      setOrderInfo(orderInfo);

      // 更新購物車資訊
      dispatch(fetchCarts(false));
    } catch (error) {
      toast.error(error);
    }
  };

  const handleBackToCart = async () => {
    await handleSwitchStep(0, false);
    // 重設信用卡欄位（基於隱私考量，清除敏感資訊）
    // keepError/keepDirty/keepTouched: false 只能清除「之前已存在」的狀態
    // const resetOptions = { keepError: false, keepDirty: false, keepTouched: false };
    // resetField('cardNumber', resetOptions);
    // resetField('cardExp', resetOptions);
    // resetField('cardCvc', resetOptions);
    // 由於 mode: 'onChange'，resetField 改變值會觸發異步的 zodResolver 驗證
    // 異步驗證完成後會產生「新的」錯誤，這些錯誤不受 resetOptions 控制
    // 因此需要用 setTimeout 確保在異步驗證完成後，再用 reset() 清除所有狀態
    // const currentValues = getValues();
    // setTimeout(() => reset(currentValues, { keepValues: true }), 0);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit, onError)} noValidate>
        <div className="row flex-column-reverse flex-lg-row">
          <div className="col-lg-8 d-flex flex-column row-gap-6 row-gap-lg-10">
            <Test />
            <TestPay />
            <TestReceipt />
            <OrderMessageSection />
          </div>
          <CartDetail deliveryFee={deliveryFee} onBack={handleBackToCart} />
        </div>
        {/* 手機版按鈕 */}
        <div className="d-lg-none my-6">
          <Button type="submit" variant="filled-primary" shape="pill" size="lg" className="w-100 text-nowrap">
            立即付款
          </Button>
          <Button
            type="button"
            variant="outline-neutral"
            shape="pill"
            size="lg"
            className="w-100 text-nowrap mt-4"
            onClick={handleBackToCart}
          >
            返回購物車
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}

export default CheckoutForm;

// 取得卡片品牌
function getCardBrand(cardNumber) {
  const cardData = [
    { brand: 'Visa', regex: /^4/ },
    { brand: 'MasterCard', regex: /^5[1-5]|^2(22[1-9]|2[3-9][0-9]|[3-6][0-9]{2}|7[0-1][0-9]|720)/ },
    { brand: 'JCB', regex: /^35(2[89]|[3-8][0-9])/ },
    { brand: 'American Express', regex: /^3[47]/ },
  ];

  const match = cardData.find(item => item.regex.test(cardNumber));
  return match ? match.brand : 'Unknown';
}

// 處理信用卡付款（獨立方法，確保錯誤不會中斷流程）
async function processCreditCardPayment(orderId) {
  try {
    await payApi.createPayment(orderId);
  } catch (error) {
    // 付款失敗時記錄錯誤但不中斷流程
    // 使用 toast 顯示錯誤訊息，Infinity 避免自動消失
    toast(
      t => (
        <div className="d-flex align-items-center gap-3">
          <span className="material-symbols-rounded bg-danger text-white rounded-circle p-1">close</span>
          <div>
            <span>信用卡付款處理失敗，請稍後查看訂單狀態</span>
            <br />
            <span className="text-danger fs-sm">{error}</span>
          </div>
          <span className="material-symbols-rounded" onClick={() => toast.dismiss(t.id)} style={{ cursor: 'pointer' }}>
            close
          </span>
        </div>
      ),
      { duration: Infinity },
    );
  }
}

function buildOrderPayload(data) {
  /**
   * NOTE: 課程 order API 限制必須含有 user 物件，其中 name, email, tel, address 必填不可為空
   * 除了 message 以外，不在 user 物件中的欄位，會被後端忽略
   */
  const payload = {
    user: {
      email: data.orderContact.email,
      name: data.recipient.name,
      tel: data.recipient.phone,
      address: data.recipient.address,
      shipping: {
        method: data.shipping.method,
      },
      payment: {
        method: data.payment.method,
        details: {
          brand: getCardBrand(data.payment.details.cardNumber),
          last4: data.payment.details.cardNumber.slice(-4),
        },
      },
      billing: data.billing.isSameAsRecipient
        ? {
            name: data.recipient.name,
            tel: data.recipient.phone,
            address: data.recipient.address,
          }
        : {
            name: data.billing.name,
            tel: data.billing.phone,
            address: data.billing.address,
          },
      receipt: {
        type: data.receipt.type,
        details: { ...data.receipt.details },
      },
    },
    message: data.message,
  };

  return payload;
}

function buildOrderInfo(orderResponse, recipientEmail, paymentMethod) {
  // 建立 orderInfo 基礎物件
  return {
    orderId: orderResponse.orderId,
    email: recipientEmail,
    // 是否轉帳付款
    isTransfer: paymentMethod === '轉帳',
    // 轉帳繳費截止時間 (建立訂單時間後 3 天的 23:59:59) (timestamp)
    transferDeadline: new Date(orderResponse.create_at * 1000 + 3 * 24 * 60 * 60 * 1000).setHours(23, 59, 59, 999),
  };
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => {
    if (acc === null || acc === undefined) return undefined;
    return acc[key];
  }, obj);
}
