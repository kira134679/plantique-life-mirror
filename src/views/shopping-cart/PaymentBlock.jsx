import { deliveryOptions, paymentOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { Dropdown } from 'react-bootstrap';
import { Controller, useFormContext } from 'react-hook-form';
import CreditcardInput from './CreditcardInput';

export default function PaymentBlock({ deliveryToggleRef, paymentToggleRef, paymentMethod }) {
  const {
    control,
    formState: { errors, dirtyFields },
    setFocus,
  } = useFormContext();

  return (
    <section className="border border-2 p-4 p-lg-6">
      <h6 className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
        選擇運送及付款方式 <span className="text-danger">*</span>
      </h6>
      {/* 運送方式 */}
      <p className="fs-lg-7 text-neutral-700 mb-2">運送方式</p>
      <Controller
        name="delivery"
        control={control}
        render={({ field }) => (
          <>
            <Dropdown
              className={clsx(
                'checkout-dropdown',
                (errors.delivery || (!errors.delivery && dirtyFields.delivery)) && 'zod-validated',
              )}
              onSelect={field.onChange}
            >
              <Dropdown.Toggle
                ref={deliveryToggleRef}
                variant=""
                className={clsx(
                  'border w-100 text-start text-neutral-500 fs-sm fs-lg-8',
                  errors.delivery && 'is-invalid',
                  !errors.delivery && dirtyFields.delivery && 'is-valid',
                )}
              >
                {(field.value && <span className="text-neutral-700">{field.value}</span>) || '請選擇運送方式'}
              </Dropdown.Toggle>
              <Dropdown.Menu className="w-100">
                {deliveryOptions.map(option => (
                  <Dropdown.Item key={option} eventKey={option} className="fs-sm fs-lg-8">
                    {option}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <div className="fs-sm text-danger mt-1">{errors.delivery?.message}</div>
          </>
        )}
      />
      <p className="fs-sm text-neutral-400 mt-1">* 宅配貨到付款會產生額外手續費</p>
      <p className="fs-sm text-neutral-400 mb-3">* 宅配週日不配送</p>
      {/* 付款方式 */}
      <p className="fs-lg-7 text-neutral-700 mb-2">付款方式</p>
      <Controller
        name="payment"
        control={control}
        render={({ field }) => (
          <>
            <Dropdown
              className={clsx(
                'checkout-dropdown',
                (errors.payment || (!errors.payment && dirtyFields.payment)) && 'zod-validated',
              )}
              onSelect={field.onChange}
            >
              <Dropdown.Toggle
                ref={paymentToggleRef}
                variant=""
                className={clsx(
                  'border w-100 text-start text-neutral-500 fs-sm fs-lg-8',
                  errors.payment && 'is-invalid',
                  !errors.payment && dirtyFields.payment && 'is-valid',
                )}
              >
                {(field.value && <span className="text-neutral-700">{field.value}</span>) || '請選擇付款方式'}
              </Dropdown.Toggle>
              <Dropdown.Menu className="w-100">
                {paymentOptions.map(option => (
                  <Dropdown.Item key={option} eventKey={option} className="fs-sm fs-lg-8">
                    {option}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <div className="fs-sm text-danger mt-1">{errors.payment?.message}</div>
          </>
        )}
      />
      {/* 條件顯示：信用卡欄位 */}
      {paymentMethod === '信用卡一次付清' && (
        <CreditcardInput control={control} errors={errors} dirtyFields={dirtyFields} setFocus={setFocus} />
      )}
    </section>
  );
}
