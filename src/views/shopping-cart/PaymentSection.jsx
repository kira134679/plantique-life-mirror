import Button from '@/components/Button';
import FieldError from '@/components/form/FieldError';
import RadioAccordion from '@/components/form/RadioAccordion';
import { PAYMENT_METHODS, paymentOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { useState } from 'react';
import { Form } from 'react-bootstrap';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { IMask, IMaskInput } from 'react-imask';

const creditCardOption = paymentOptions.find(opt => opt.value === PAYMENT_METHODS.CREDIT_CARD);

export default function PaymentSection() {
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
            <Form.Group controlId="payment-card-number" className="col-9">
              <Form.Label className="fs-lg-7 text-neutral-700">信用卡卡號</Form.Label>
              <Controller
                name="payment.details.cardNumber"
                control={control}
                render={({ field: { onBlur, onChange, value, ref }, fieldState: { error } }) => (
                  <>
                    <IMaskInput
                      mask="0000-0000-0000-0000"
                      value={value}
                      inputRef={ref}
                      overwrite={true}
                      onBlur={onBlur}
                      onAccept={value => onChange(value)}
                      id="payment-card-number"
                      placeholder="****-****-****-****"
                      className={clsx('form-control fs-sm fs-lg-8', error && 'is-invalid')}
                    />
                    <FieldError error={error} />
                  </>
                )}
              />
            </Form.Group>

            <Form.Group controlId="payment-expiration-date" className="col-6">
              <Form.Label className="fs-lg-7 text-neutral-700">卡片有效期限</Form.Label>
              <Controller
                name="payment.details.expirationDate"
                control={control}
                render={({ field: { onBlur, onChange, value, ref }, fieldState: { error } }) => (
                  <>
                    <IMaskInput
                      mask="MM/YY"
                      value={value}
                      inputRef={ref}
                      overwrite={true}
                      onBlur={onBlur}
                      onAccept={value => onChange(value)}
                      id="payment-expiration-date"
                      placeholder="MM/YY"
                      className={clsx('form-control cart-card-exp fs-sm fs-lg-8', error && 'is-invalid')}
                      blocks={{
                        MM: { mask: IMask.MaskedRange, from: 1, to: 12 },
                        YY: { mask: IMask.MaskedRange, from: 25, to: 99 },
                      }}
                    />
                    <FieldError error={error} />
                  </>
                )}
              />
            </Form.Group>

            <Form.Group controlId="payment-security-code" className="col-6">
              <Form.Label className="fs-lg-7 text-neutral-700">安全碼</Form.Label>

              <Controller
                name="payment.details.securityCode"
                control={control}
                render={({ field: { onBlur, onChange, value, ref }, fieldState: { error } }) => (
                  <>
                    <div className="position-relative">
                      <IMaskInput
                        mask="000"
                        value={value}
                        inputRef={ref}
                        overwrite={true}
                        onBlur={onBlur}
                        onAccept={value => onChange(value)}
                        id="payment-security-code"
                        placeholder="CVC"
                        type={isSecurityCodeVisible ? 'text' : 'password'} // TODO: type強制為text?
                        className={clsx('form-control fs-sm fs-lg-8', error && 'is-invalid')}
                      />
                      <Button
                        type="button"
                        className={clsx(
                          'cart-custom-icon-btn',
                          'position-absolute top-50 translate-middle-y p-0 border-0',
                          !error && !dirtyFields.payment?.details?.securityCode && 'unvalidated',
                        )}
                        onClick={() => setIsSecurityCodeVisible(prev => !prev)}
                      >
                        <span className="d-block material-symbols-rounded fs-6">
                          {isSecurityCodeVisible ? 'visibility_off' : 'visibility'}
                        </span>
                      </Button>
                    </div>
                    <FieldError error={error} />
                  </>
                )}
              />
            </Form.Group>

            <Form.Group controlId="is-same-as-recipient" className="col-12">
              <Form.Check type="checkbox" label="帳單資訊與收件資訊相同" {...register('billing.isSameAsRecipient')} />
            </Form.Group>

            {!isSameAsRecipient && (
              <>
                <Form.Group controlId="billing-name" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人姓名</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="王小明"
                    {...register('billing.name')}
                    isInvalid={errors.billing?.name}
                  />
                  <FieldError error={errors.billing?.name} />
                </Form.Group>

                <Form.Group controlId="billing-phone" className="col-6">
                  <Form.Label className="fs-lg-7 text-neutral-700">持卡人電話</Form.Label>
                  <Controller
                    name="billing.phone"
                    control={control}
                    render={({ field: { onBlur, onChange, value, ref }, fieldState: { error } }) => (
                      <>
                        <IMaskInput
                          mask="0000-000-000"
                          value={value}
                          inputRef={ref}
                          overwrite={true}
                          onBlur={onBlur}
                          onAccept={value => onChange(value)}
                          id="billing-phone"
                          placeholder="0912-123-123"
                          className={clsx('form-control fs-sm fs-lg-8 checkout-form-control', error && 'is-invalid')}
                        />
                        <FieldError error={error} />
                      </>
                    )}
                  />
                </Form.Group>

                <Form.Group controlId="billing-address" className="col-12">
                  <Form.Label className="fs-lg-7 text-neutral-700">帳單地址</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="請填寫帳單地址"
                    {...register('billing.address')}
                    isInvalid={errors.billing?.address}
                  />
                  <FieldError error={errors.billing?.address} />
                </Form.Group>
              </>
            )}
          </div>
        </RadioAccordion.Item>
      </RadioAccordion>
    </fieldset>
  );
}
