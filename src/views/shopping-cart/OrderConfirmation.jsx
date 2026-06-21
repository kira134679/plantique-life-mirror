import { guestOrderApi } from '@/api';
import Button from '@/components/Button';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router';

function OrderConfirmation({ orderId }) {
  const [orderData, setOrderData] = useState();

  useEffect(() => {
    if (orderId) {
      const getOrderData = async () => {
        try {
          const res = await guestOrderApi.fetchOrderById(orderId);
        } catch (error) {
          toast.error(error);
        }
      };
      getOrderData();
    }
  }, [orderId]);

  return (
    <>
      <div className="completed-svg-wrapper mx-auto">
        <svg className="completed-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <g strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10">
            <circle className="completed-svg-circle-outline" cx="12" cy="12" r="11.5" />
            <circle className="completed-svg-circle-fill" cx="12" cy="12" r="11.5" />
            <circle className="completed-svg-circle-fill-center" cx="12" cy="12" r="11.5" />
            <path className="completed-svg-tick" d="M7 12 L10.5 15.5 L17.5 9" />
          </g>
        </svg>
      </div>
      <div className="completed-message-wrapper">
        <div className="text-center py-12">
          <p className="h4 fs-lg-3 text-neutral-700 mb-4">感謝您的訂購！</p>
          <p className="fs-6 fs-lg-5 text-neutral-700 mb-1">
            {/* 您的訂單編號 <span className="text-danger">{orderId.orderId}</span> */}
          </p>
          <p className="fs-8 fs-lg-7 text-neutral-400">商品會於出貨時再通知您。</p>
          <p className="fs-8 fs-lg-7 text-neutral-400">
            {/* 訂單確認郵件已經發送至您的電子信箱：<span>{orderId.email}</span>。<br /> */}
            您可至「我的訂單」頁面查看訂單狀態，有任何問題或意見也歡迎透過線上客服聯繫我們，或撥打客服專線：
            <span className="text-nowrap">02-0800-0800</span>
          </p>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-lg-auto">
            <div className="d-flex flex-column-reverse flex-lg-row gap-4">
              <Button
                type="button"
                as={Link}
                to="/member/orders"
                variant="outline-neutral"
                shape="pill"
                size="lg"
                className="flex-grow-1"
              >
                查看訂單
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
      </div>
    </>
  );
}

export default OrderConfirmation;
