import { guestOrderApi } from '@/api';
import Button from '@/components/Button';
import {
  CARRIER_OPTIONS,
  carrierOptions,
  HOME_DELIVERY_FEE,
  paymentOptions,
  RECEIPT_OPTIONS,
  receiptOptions,
  SHIPPING_OPTIONS,
  shippingOptions,
} from '@/const/guestConst';
import { timestampToDate } from '@/utils/utils';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router';

function OrderConfirmation({ orderId }) {
  const [orderData, setOrderData] = useState();
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setRetryCount(count => count + 1);
  };

  useEffect(() => {
    if (!orderId) return;

    let ignore = false;

    const getOrderData = async () => {
      setHasError(false);
      setOrderData(undefined);

      try {
        const orderData = await guestOrderApi.fetchOrderById(orderId);
        if (!ignore) setOrderData(orderData.order);
      } catch (error) {
        if (!ignore) {
          setHasError(true);
          toast.error(error);
        }
      }
    };

    getOrderData();

    return () => {
      ignore = true;
    };
  }, [orderId, retryCount]);

  if (hasError) {
    return (
      <section className="text-center py-10">
        <h2 className="h5 text-neutral-400 mb-2">資料載入失敗，請稍後再試。</h2>
        <small className="d-block">訂單（{orderId}）</small>
        <div className="hstack justify-content-center gap-4 mt-6">
          <Button type="button" as={Link} to="/" variant="filled-primary" shape="pill" size="lg">
            回首頁
          </Button>
          <Button type="button" variant="outline-neutral" shape="pill" size="lg" onClick={handleRetry}>
            重新載入
          </Button>
        </div>
      </section>
    );
  }

  if (orderData === undefined) {
    return null;
  }

  // NOTE: 目前 /orders/:order_id 找不到訂單時，會回傳 { "success": true, "order": null }
  if (orderData === null) {
    return (
      <section className="text-center py-10">
        <h2 className="h5 text-neutral-400">查無此訂單。</h2>
        <Button type="button" as={Link} to="/" variant="filled-primary" shape="pill" size="lg" className="mt-6">
          回首頁
        </Button>
      </section>
    );
  }

  const { name, email, tel, address, payment, receipt, shipping } = orderData.user;
  const paymentOption = paymentOptions.find(opt => opt.value === payment.method)?.label;
  const shippingOption = shippingOptions.find(opt => opt.value === shipping.method)?.label;
  const receiptOption = receiptOptions.find(opt => opt.value === receipt.type)?.label;
  const carrierOption = carrierOptions.find(opt => opt.value === receipt.details?.carrier)?.label;

  const { total } = orderData;
  const products = Object.values(orderData.products);
  const totalBeforeDiscount = products.reduce((sum, product) => sum + product.total, 0);
  const discountAmount = totalBeforeDiscount - total;

  const isPaid = orderData.is_paid;

  return (
    <>
      <section className="mb-4 mb-lg-8">
        <h2 className="h3 mb-2">{isPaid ? '感謝您的訂購！' : '訂單已成立，付款尚未完成'}</h2>
        <small className="d-block">訂單({orderData.id})</small>
        <small className="d-block">下單日：{timestampToDate(orderData.create_at)}</small>
      </section>

      <div className="row flex-lg-row-reverse row-gap-4">
        <div className="col-12 col-lg-5">
          <div className="d-flex flex-column gap-4 gap-lg-8 border border-2 border-neutral-200 p-3 p-lg-4">
            <h3 className="h5">訂購內容</h3>
            <ul className="list-unstyled d-flex flex-column gap-3 gap-lg-4">
              {products.map(product => (
                <li key={product.id}>
                  <div className="row gx-3">
                    <div className="col-4">
                      <img
                        className="cart-product-img w-100 object-fit-cover"
                        src={product.product?.imageUrl}
                        alt={product.product?.title}
                      />
                    </div>
                    <div className="col-8 my-auto">
                      <div className="d-flex gap-2">
                        <div className="col-6 mb-1 mb-lg-0">
                          <h4 className="fs-7 fs-lg-6 text-neutral-700 noto-serif-tc text-nowrap mb-2">
                            {product.product?.title}
                          </h4>
                          <p className="fs-sm text-neutral-400">
                            商品數量 : <span className="text-neutral-500">{product.qty}</span>
                          </p>
                        </div>
                        <div className="d-flex justify-content-between col-6 mb-md-0">
                          <p className="fs-8 fw-bold lh-sm fs-lg-7 noto-serif-tc text-primary-700">{`NT$${product.product?.price.toLocaleString()}`}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="list-unstyled vstack gap-3 gap-lg-4">
              <li className="hstack justify-content-between">
                <span className="fs-sm fs-lg-8 text-neutral-400">商品小計</span>
                <span className="fs-sm fs-lg-8 text-neutral-500">{`NT$${totalBeforeDiscount.toLocaleString()}`}</span>
              </li>
              <li className="hstack justify-content-between">
                <span className="fs-sm fs-lg-8 text-neutral-400">運費</span>
                <span className="fs-sm fs-lg-8 text-secondary">
                  {shipping.method === SHIPPING_OPTIONS.HOME_DELIVERY ? (
                    <>
                      NT$0 <del className="text-neutral-400">{`$${HOME_DELIVERY_FEE}`}</del>
                    </>
                  ) : (
                    'NT$0'
                  )}
                </span>
              </li>
              <li className="hstack justify-content-between">
                <span className="fs-sm fs-lg-8 text-neutral-400">折扣優惠</span>
                <span className="fs-sm fs-lg-8 text-secondary">{`${discountAmount > 0 ? '- ' : ''}NT$${discountAmount.toLocaleString()}`}</span>
              </li>
            </ul>
            <div className="hstack justify-content-between">
              <span className="fs-lg-7 text-neutral-700">總金額</span>
              <span className="fs-7 fs-lg-6 fw-bold lh-sm noto-serif-tc text-neutral-700">{`NT$${total.toLocaleString()}`}</span>
            </div>

            <div className="d-flex gap-4">
              <Button
                type="button"
                as={Link}
                to="/member/orders"
                variant="outline-neutral"
                shape="pill"
                size="lg"
                className="flex-grow-1"
              >
                訂單一覽
              </Button>
              <Button
                type="button"
                as={Link}
                to="/products"
                variant="filled-primary"
                shape="pill"
                size="lg"
                className="flex-grow-1"
              >
                繼續購物
              </Button>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="row g-3 g-lg-4">
            <div className="col-12 col-lg-6">
              <div className="border border-2 border-neutral-200 p-3 p-lg-4 h-100">
                <h3 className="h5 mb-4 mb-lg-6">聯絡資訊</h3>
                <p>{name}</p>
                <p>{email}</p>
                <p>{tel}</p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="border border-2 border-neutral-200 p-3 p-lg-4 h-100">
                <h3 className="h5 mb-4 mb-lg-6">運送資訊</h3>
                <p>{shippingOption}</p>
                <p>{address}</p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="border border-2 border-neutral-200 p-3 p-lg-4 h-100">
                <h3 className="h5 mb-4 mb-lg-6">付款資訊</h3>
                <span className={clsx('badge', isPaid ? 'bg-primary-100 text-primary' : 'bg-danger-100 text-danger')}>
                  {isPaid ? '已付款' : '尚未完成付款'}
                </span>
                <p>{paymentOption}</p>
                <p>{`${payment.details?.brand}•${payment.details?.last4}`}</p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="border border-2 border-neutral-200 p-3 p-lg-4 h-100">
                <h3 className="h5 mb-4 mb-lg-6">發票資訊</h3>
                <p>{receiptOption}</p>
                {receipt.type === RECEIPT_OPTIONS.INDIVIDUAL && (
                  <>
                    {receipt.details?.carrier === CARRIER_OPTIONS.NONE && <p>{carrierOption}</p>}
                    {receipt.details?.carrier === CARRIER_OPTIONS.MOBILE && (
                      <>
                        <p>{carrierOption}</p>
                        <p>{receipt.details?.mobileBarcode}</p>
                      </>
                    )}
                  </>
                )}

                {receipt.type === RECEIPT_OPTIONS.COMPANY && (
                  <div>
                    <p>{`統一編號 ${receipt.details?.ubn}`}</p>
                    <p>{receipt.details?.companyName}</p>
                  </div>
                )}
                <p></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OrderConfirmation;
