import cartReducer, { deleteCarts, fetchCarts } from '@/slice/cartSlice';

describe('已套用優惠券', () => {
  const createStateWithCoupon = () => ({
    ...cartReducer(undefined, { type: 'unknown' }),
    couponCode: 'PLANTFAN10',
  });

  test('結帳前移除購物車內全部品項時，應取消套用優惠券', () => {
    const stateBeforeDelete = createStateWithCoupon();

    const action = deleteCarts.fulfilled(
      {
        data: {
          carts: [],
          total: 0,
          final_total: 0,
        },
      },
      'requestId',
      false, // preventGlobalLoading
    );

    const stateAfterDelete = cartReducer(stateBeforeDelete, action);

    expect(stateAfterDelete.couponCode).toBe('');
  });

  test('重新取得購物車為空時，不會保留優惠券套用狀態', () => {
    const stateWithCoupon = createStateWithCoupon();

    const action = fetchCarts.fulfilled(
      {
        data: {
          carts: [],
          total: 0,
          final_total: 0,
        },
      },
      'requestId',
      false, // preventGlobalLoading
    );

    const stateAfterRefetch = cartReducer(stateWithCoupon, action);

    expect(stateAfterRefetch.couponCode).toBe('');
  });
});
