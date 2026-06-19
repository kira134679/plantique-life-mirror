import Button from '@/components/Button';
import { SHIPPING_OPTIONS } from '@/const/guestConst';
import { useFormContext, useWatch } from 'react-hook-form';
import { useSelector } from 'react-redux';

export default function CartDetail({ deliveryFee, onBack }) {
  const { carts, total, finalTotal } = useSelector(state => state.cart);
  const { control } = useFormContext();
  const shippingMethod = useWatch({ control, name: 'shipping.method' });

  return (
    <div className="col-lg-4 mb-6 mb-lg-0">
      <section className="border border-2 p-4 p-lg-6">
        <h6 className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">訂單明細</h6>
        <ul className="cart-list checkout-list list-unstyled pb-4 pb-lg-8 border-bottom mb-4 mb-lg-8">
          {carts.map(cartItem => (
            <li key={cartItem.id}>
              <div className="row gx-3">
                <div className="col-4">
                  <img
                    className="cart-product-img w-100 object-fit-cover"
                    src={cartItem.product.imageUrl}
                    alt={cartItem.product.title}
                  />
                </div>
                <div className="col-8 my-auto">
                  <div className="d-flex gap-2">
                    <div className="col-6 mb-1 mb-lg-0">
                      <h4 className="fs-7 fs-lg-6 text-neutral-700 noto-serif-tc text-nowrap mb-2">
                        {cartItem.product.title}
                      </h4>
                      <p className="fs-sm text-neutral-400">
                        商品數量 : <span className="text-neutral-500">{cartItem.qty}</span>
                      </p>
                    </div>
                    <div className="d-flex justify-content-between col-6 mb-md-0">
                      <p className="fs-8 fw-bold lh-sm fs-lg-7 noto-serif-tc text-primary-700">{`NT$${cartItem.product.price.toLocaleString()}`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="d-flex justify-content-between mb-3 mb-lg-4">
          <span className="fs-sm fs-lg-8 text-neutral-400">商品小計</span>
          <span className="fs-sm fs-lg-8 text-neutral-500">{`NT$${total.toLocaleString()}`}</span>
        </div>
        <div className="d-flex justify-content-between mb-3 mb-lg-4">
          <span className="fs-sm fs-lg-8 text-neutral-400">運費</span>
          <span className="fs-sm fs-lg-8 text-secondary">
            {shippingMethod === SHIPPING_OPTIONS.HOME_DELIVERY ? (
              <>
                NT$0 <del className="text-neutral-400">{`$${deliveryFee}`}</del>
              </>
            ) : (
              'NT$0'
            )}
          </span>
        </div>
        <div className="d-flex justify-content-between mb-3 mb-lg-4">
          <span className="fs-sm fs-lg-8 text-neutral-400">折扣優惠</span>
          <span className="fs-sm fs-lg-8 text-secondary">{`NT$${(total - finalTotal).toLocaleString()}`}</span>
        </div>
        <div className="d-flex justify-content-between mb-4 mb-lg-8">
          <span className="fs-lg-7 text-neutral-700">總金額</span>
          <span className="fs-7 fs-lg-6 fw-bold lh-sm noto-serif-tc text-neutral-700">{`NT$${finalTotal.toLocaleString()}`}</span>
        </div>
        <div className="d-none d-lg-flex gap-lg-4 flex-lg-wrap">
          <Button
            type="button"
            variant="outline-neutral"
            shape="pill"
            size="lg"
            className="text-nowrap flex-lg-grow-1 checkout-btn-basis px-lg-5"
            onClick={onBack}
          >
            返回購物車
          </Button>
          <Button
            type="submit"
            variant="filled-primary"
            shape="pill"
            size="lg"
            className="text-nowrap flex-lg-grow-1 checkout-btn-basis"
          >
            立即付款
          </Button>
        </div>
      </section>
    </div>
  );
}
