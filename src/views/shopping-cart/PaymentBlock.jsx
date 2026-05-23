import { shippingOptions, paymentOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { Dropdown } from 'react-bootstrap';
import { Controller, useFormContext } from 'react-hook-form';
import CreditcardInput from './CreditcardInput';

export default function PaymentBlock({ deliveryToggleRef, paymentToggleRef }) {
  const {
    control,
    formState: { errors, dirtyFields },
    setFocus,
  } = useFormContext();

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
        選擇運送及付款方式 <span className="text-danger">*</span>
      </legend>
      <label htmlFor="shippingMethod" className="form-label fs-lg-7 text-neutral-700">
        運送方式
      </label>
      <Controller
        name="shipping.method"
        control={control}
        render={({ field }) => (
          <>
            <Dropdown
              className={clsx(
                'checkout-dropdown',
                (errors.shipping?.method || (!errors.shipping?.method && dirtyFields.shipping?.method)) &&
                  'zod-validated',
              )}
              onSelect={field.onChange}
            >
              <Dropdown.Toggle
                id="shippingMethod"
                ref={deliveryToggleRef}
                variant=""
                className={clsx(
                  'border w-100 text-start text-neutral-500 fs-sm fs-lg-8',
                  errors.shipping?.method && 'is-invalid',
                  !errors.shipping?.method && dirtyFields.shipping?.method && 'is-valid',
                )}
              >
                {(field.value && <span className="text-neutral-700">{field.value}</span>) || '請選擇運送方式'}
              </Dropdown.Toggle>
              <Dropdown.Menu className="w-100">
                {shippingOptions.map(option => (
                  <Dropdown.Item key={option} eventKey={option} className="fs-sm fs-lg-8">
                    {option}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            {errors.shipping?.method?.message && (
              <div className="fs-sm text-danger mt-1">{errors.shipping?.method?.message}</div>
            )}
          </>
        )}
      />
      <ul className="list-unstyled">
        <li className="fs-sm text-neutral-400 mt-1">* 宅配貨到付款會產生額外手續費</li>
        <li className="fs-sm text-neutral-400 mb-3">* 宅配週日不配送</li>
      </ul>
      {/* 付款方式 */}
      <label htmlFor="payment" className="form-label fs-lg-7 text-neutral-700">
        付款方式
      </label>
      <Controller
        name="payment.method"
        control={control}
        value={'信用卡'}
        render={({ field }) => (
          <>
            <Dropdown
              className={clsx(
                'checkout-dropdown',
                (errors.payment?.method || (!errors.payment?.method && dirtyFields.payment?.method)) && 'zod-validated',
              )}
              onSelect={field.onChange}
            >
              <Dropdown.Toggle
                id="payment"
                ref={paymentToggleRef}
                variant=""
                className={clsx(
                  'border w-100 text-start text-neutral-500 fs-sm fs-lg-8',
                  errors.payment?.method && 'is-invalid',
                  !errors.payment?.method && dirtyFields.payment?.method && 'is-valid',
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
            {errors.payment?.method?.message && (
              <div className="fs-sm text-danger mt-1">{errors.payment?.method?.message}</div>
            )}
          </>
        )}
      />
      {/* <CreditcardInput control={control} errors={errors} dirtyFields={dirtyFields} setFocus={setFocus} /> */}
    </fieldset>
  );
}
