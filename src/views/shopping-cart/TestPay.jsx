import Button from '@/components/Button';
import RadioAccordion from '@/components/form/RadioAccordion';
import { PAYMENT_METHODS, paymentOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { useState } from 'react';
import { Form } from 'react-bootstrap';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { IMask, IMaskInput } from 'react-imask';

const creditCardOption = paymentOptions.find(opt => opt.value === PAYMENT_METHODS.CREDIT_CARD);

export default function TestPay() {
  const {
    control,
    formState: { dirtyFields, errors },
    register,
  } = useFormContext();
  const [isCvcVisible, setIsCvcVisible] = useState(false);
  const isBillingInfoSameAsShipping = useWatch({ control, name: 'isBillingInfoSameAsShipping' });

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">付款資訊</legend>

      <RadioAccordion name="payment.method">
        <RadioAccordion.Item label={creditCardOption.label} value={creditCardOption.value}>
          <div className="row row-cols-4 gy-3 gy-lg-4">
            <Form.Group controlId="test-card-number" className="col-9">
              <Form.Label className="fs-lg-7 text-neutral-700">信用卡卡號</Form.Label>
              <Controller
                name="payment.details.cardNumber"
                control={control}
                render={({ field: { onChange, value, ref } }) => (
                  <IMaskInput
                    mask="0000-0000-0000-0000"
                    value={value}
                    inputRef={ref}
                    overwrite={true}
                    onAccept={value => onChange(value)}
                    id="test-card-number"
                    placeholder="****-****-****-****"
                    className={clsx(
                      'form-control fs-sm fs-lg-8',
                      errors.payment?.details?.cardNumber && 'is-invalid',
                      // !errors.cardNumber && dirtyFields.cardNumber && 'is-valid',
                    )}
                  />
                )}
                isInvalid={errors.payment?.details?.cardNumber}
              />
              {errors.payment?.details?.cardNumber?.message && (
                <Form.Control.Feedback type="invalid">
                  {errors.payment?.details?.cardNumber?.message}
                </Form.Control.Feedback>
              )}
            </Form.Group>

            <Form.Group controlId="test-card-exp" className="col-6">
              <Form.Label className="fs-lg-7 text-neutral-700">卡片有效期限</Form.Label>
              <Controller
                name="payment.details.expirationDate"
                control={control}
                render={({ field: { onChange, value, ref } }) => (
                  <IMaskInput
                    mask="MM/YY"
                    value={value}
                    inputRef={ref}
                    overwrite={true}
                    onAccept={value => onChange(value)}
                    id="test-card-exp"
                    placeholder="MM/YY"
                    className={clsx(
                      'form-control cart-card-exp fs-sm fs-lg-8',
                      errors.payment?.details?.expirationDate && 'is-invalid',
                      // !errors.cardExp && dirtyFields.cardExp && 'is-valid',
                    )}
                    blocks={{
                      MM: { mask: IMask.MaskedRange, from: 1, to: 12 },
                      YY: { mask: IMask.MaskedRange, from: 25, to: 99 },
                    }}
                  />
                )}
                isInvalid={errors.payment?.details?.expirationDate}
              />
              {errors.payment?.details?.expirationDate?.message && (
                <Form.Control.Feedback type="invalid">
                  {errors.payment?.details?.expirationDate?.message}
                </Form.Control.Feedback>
              )}
            </Form.Group>

            <Form.Group controlId="test-card-cvc" className="col-6">
              <Form.Label className="fs-lg-7 text-neutral-700">安全碼</Form.Label>

              <Controller
                name="payment.details.cvc"
                control={control}
                render={({ field: { onChange, value, ref } }) => (
                  <div className="position-relative">
                    <IMaskInput
                      mask="000"
                      value={value}
                      inputRef={ref}
                      overwrite={true}
                      onAccept={value => onChange(value)}
                      id="test-card-cvc"
                      placeholder="CVC"
                      type={isCvcVisible ? 'text' : 'password'} // TODO: type強制為text?
                      className={clsx(
                        'form-control fs-sm fs-lg-8',
                        errors.payment?.details?.cvc && 'is-invalid',
                        // !errors.payment?.details?.cvc && dirtyFields.payment?.details?.cvc && 'is-valid',
                        // !errors.payment?.details?.cvc && !dirtyFields.payment?.details?.cvc && 'unvalidated',
                      )}
                    />
                    <Button
                      type="button"
                      className={clsx(
                        'cart-custom-icon-btn',
                        'position-absolute top-50 translate-middle-y p-0 border-0',
                        !errors.payment?.details?.cvc && !dirtyFields.payment?.details?.cvc && 'unvalidated',
                      )}
                      onClick={() => setIsCvcVisible(prev => !prev)}
                    >
                      <span className="d-block material-symbols-rounded fs-6">
                        {isCvcVisible ? 'visibility_off' : 'visibility'}
                      </span>
                    </Button>
                  </div>
                )}
                isInvalid={errors.payment?.details?.cvc}
              />
              {errors.payment?.details?.cvc?.message && (
                <Form.Control.Feedback type="invalid">{errors.payment?.details?.cvc?.message}</Form.Control.Feedback>
              )}
            </Form.Group>

            <Form.Group controlId="is-billing-info-same-as-Shipping" className="col-12">
              <Form.Check type="checkbox" label="帳單資訊與收件資訊相同" {...register('isBillingInfoSameAsShipping')} />
            </Form.Group>

            {!isBillingInfoSameAsShipping && (
              <>
                <Form.Group controlId="test-purchaser-name" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人姓名</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="王小明"
                    {...register('purchaser.name')}
                    isInvalid={errors.purchaser?.name}
                  />
                  {errors.purchaser?.name?.message && (
                    <Form.Control.Feedback type="invalid">{errors.purchaser?.name?.message}</Form.Control.Feedback>
                  )}
                </Form.Group>

                <Form.Group controlId="test-purchaser-phone" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人電話</Form.Label>
                  <Controller
                    name="purchaser.phone"
                    control={control}
                    render={({ field: { onChange, value, ref } }) => (
                      <IMaskInput
                        mask="0000-000-000"
                        value={value}
                        inputRef={ref}
                        overwrite={true}
                        onAccept={value => onChange(value)}
                        id="test-purchaser-phone"
                        placeholder="0912-123-123"
                        className={clsx(
                          'form-control fs-sm fs-lg-8 checkout-form-control',
                          errors.purchaser?.phone && 'is-invalid',
                          // !errors.purchaser?.phone && dirtyFields.purchaser?.phone && 'is-valid',
                        )}
                      />
                    )}
                    isInvalid={errors.purchaser?.phone}
                  />
                  {errors.purchaser?.phone?.message && (
                    <Form.Control.Feedback type="invalid">{errors.purchaser?.phone?.message}</Form.Control.Feedback>
                  )}
                </Form.Group>

                <Form.Group controlId="test-purchaser-address" className="col-12">
                  <Form.Label className="fs-lg-7 text-neutral-700">帳單地址</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="請填寫帳單地址"
                    {...register('purchaser.address')}
                    isInvalid={errors.purchaser?.address}
                  />
                  {errors.purchaser?.address?.message && (
                    <Form.Control.Feedback type="invalid">{errors.purchaser?.address?.message}</Form.Control.Feedback>
                  )}
                </Form.Group>
              </>
            )}
          </div>
        </RadioAccordion.Item>
      </RadioAccordion>
    </fieldset>
  );
}
