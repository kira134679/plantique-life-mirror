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
  const [isSecurityCodeVisible, setIsSecurityCodeVisible] = useState(false);
  const isSameAsRecipient = useWatch({ control, name: 'billing.isSameAsRecipient' });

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

            <Form.Group controlId="test-card-security-code" className="col-6">
              <Form.Label className="fs-lg-7 text-neutral-700">安全碼</Form.Label>

              <Controller
                name="payment.details.securityCode"
                control={control}
                render={({ field: { onChange, value, ref } }) => (
                  <div className="position-relative">
                    <IMaskInput
                      mask="000"
                      value={value}
                      inputRef={ref}
                      overwrite={true}
                      onAccept={value => onChange(value)}
                      id="test-card-security-code"
                      placeholder="CVC"
                      type={isSecurityCodeVisible ? 'text' : 'password'} // TODO: type強制為text?
                      className={clsx(
                        'form-control fs-sm fs-lg-8',
                        errors.payment?.details?.securityCode && 'is-invalid',
                        // !errors.payment?.details?.securityCode && dirtyFields.payment?.details?.securityCode && 'is-valid',
                        // !errors.payment?.details?.securityCode && !dirtyFields.payment?.details?.securityCode && 'unvalidated',
                      )}
                    />
                    <Button
                      type="button"
                      className={clsx(
                        'cart-custom-icon-btn',
                        'position-absolute top-50 translate-middle-y p-0 border-0',
                        !errors.payment?.details?.securityCode &&
                          !dirtyFields.payment?.details?.securityCode &&
                          'unvalidated',
                      )}
                      onClick={() => setIsSecurityCodeVisible(prev => !prev)}
                    >
                      <span className="d-block material-symbols-rounded fs-6">
                        {isSecurityCodeVisible ? 'visibility_off' : 'visibility'}
                      </span>
                    </Button>
                  </div>
                )}
                isInvalid={errors.payment?.details?.securityCode}
              />
              {errors.payment?.details?.securityCode?.message && (
                <Form.Control.Feedback type="invalid">
                  {errors.payment?.details?.securityCode?.message}
                </Form.Control.Feedback>
              )}
            </Form.Group>

            <Form.Group controlId="is-same-as-recipient" className="col-12">
              <Form.Check type="checkbox" label="帳單資訊與收件資訊相同" {...register('billing.isSameAsRecipient')} />
            </Form.Group>

            {!isSameAsRecipient && (
              <>
                <Form.Group controlId="test-billing-name" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人姓名</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="王小明"
                    {...register('billing.name')}
                    isInvalid={errors.billing?.name}
                  />
                  {errors.billing?.name?.message && (
                    <Form.Control.Feedback type="invalid">{errors.billing?.name?.message}</Form.Control.Feedback>
                  )}
                </Form.Group>

                <Form.Group controlId="test-billing-phone" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人電話</Form.Label>
                  <Controller
                    name="billing.phone"
                    control={control}
                    render={({ field: { onChange, value, ref } }) => (
                      <IMaskInput
                        mask="0000-000-000"
                        value={value}
                        inputRef={ref}
                        overwrite={true}
                        onAccept={value => onChange(value)}
                        id="test-billing-phone"
                        placeholder="0912-123-123"
                        className={clsx(
                          'form-control fs-sm fs-lg-8 checkout-form-control',
                          errors.billing?.phone && 'is-invalid',
                          // !errors.billing?.phone && dirtyFields.billing?.phone && 'is-valid',
                        )}
                      />
                    )}
                    isInvalid={errors.billing?.phone}
                  />
                  {errors.billing?.phone?.message && (
                    <Form.Control.Feedback type="invalid">{errors.billing?.phone?.message}</Form.Control.Feedback>
                  )}
                </Form.Group>

                <Form.Group controlId="test-billing-address" className="col-12">
                  <Form.Label className="fs-lg-7 text-neutral-700">帳單地址</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="請填寫帳單地址"
                    {...register('billing.address')}
                    isInvalid={errors.billing?.address}
                  />
                  {errors.billing?.address?.message && (
                    <Form.Control.Feedback type="invalid">{errors.billing?.address?.message}</Form.Control.Feedback>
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
