import { SHIPPING_OPTIONS, shippingOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { Form } from 'react-bootstrap';
import { Controller, useFormContext } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function Test() {
  const {
    control,
    formState: { errors },
    register,
  } = useFormContext();
  const homeDeliveryOption = shippingOptions.find(opt => opt.value === SHIPPING_OPTIONS.HOME_DELIVERY);

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">運送資訊</legend>

      <Form.Group controlId="test-email">
        <Form.Label className="fs-lg-7 text-neutral-700">Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="name@example.com"
          {...register('orderContact.email')}
          isInvalid={errors.orderContact?.email}
        />
        {errors.orderContact?.email?.message && (
          <Form.Control.Feedback type="invalid">{errors.orderContact?.email?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group controlId="test-recipient-name">
        <Form.Label className="fs-lg-7 text-neutral-700">收件人姓名</Form.Label>
        <Form.Control
          type="text"
          placeholder="請輸入全名"
          {...register('recipient.name')}
          isInvalid={errors.recipient?.name}
        />
        {errors.recipient?.name?.message && (
          <Form.Control.Feedback type="invalid">{errors.recipient?.name?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group controlId="test-recipient-phone">
        <Form.Label className="fs-lg-7 text-neutral-700">收件人電話</Form.Label>
        <Controller
          name="recipient.phone"
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <IMaskInput
              mask="0000-000-000"
              value={value}
              inputRef={ref}
              overwrite={true}
              onAccept={value => onChange(value)}
              id="test-recipient-phone"
              placeholder="ex: 0912-123-123"
              className={clsx(
                'form-control fs-sm fs-lg-8 checkout-form-control',
                errors.recipient?.phone && 'is-invalid',
                // !errors.recipient?.phone && dirtyFields.recipient?.phone && 'is-valid',
              )}
            />
          )}
          isInvalid={errors.recipient?.phone}
        />
        {errors.recipient?.phone?.message && (
          <Form.Control.Feedback type="invalid">{errors.recipient?.phone?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group controlId="test-recipient-address">
        <Form.Label className="fs-lg-7 text-neutral-700">收件人地址</Form.Label>
        <Form.Control
          type="text"
          placeholder="請填寫收件地址"
          {...register('recipient.address')}
          isInvalid={errors.recipient?.address}
        />
        {errors.recipient?.address?.message && (
          <Form.Control.Feedback type="invalid">{errors.recipient?.address?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      <h6 className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">運送方式</h6>

      <Form.Check
        type="radio"
        {...register('shipping.method')}
        label={homeDeliveryOption.label}
        value={homeDeliveryOption.value}
        id="test-shipping-method"
      />
    </fieldset>
  );
}
