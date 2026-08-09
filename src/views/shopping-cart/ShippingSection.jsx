import FieldError from '@/components/form/FieldError';
import { SHIPPING_OPTIONS, shippingOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { Form } from 'react-bootstrap';
import { Controller, useFormContext } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function ShippingSection() {
  const {
    control,
    formState: { errors },
    register,
  } = useFormContext();
  const homeDeliveryOption = shippingOptions.find(opt => opt.value === SHIPPING_OPTIONS.HOME_DELIVERY);

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">運送資訊</legend>

      <div className="vstack gap-3 gap-lg-4">
        <Form.Group controlId="order-contact-email">
          <Form.Label className="fs-lg-7 text-neutral-700">Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="name@example.com"
            {...register('orderContact.email')}
            isInvalid={errors.orderContact?.email}
          />
          <FieldError error={errors.orderContact?.email} />
        </Form.Group>

        <Form.Group controlId="recipient-name">
          <Form.Label className="fs-lg-7 text-neutral-700">收件人姓名</Form.Label>
          <Form.Control
            type="text"
            placeholder="請輸入全名"
            {...register('recipient.name')}
            isInvalid={errors.recipient?.name}
          />
          <FieldError error={errors.recipient?.name} />
        </Form.Group>

        <Form.Group controlId="recipient-phone">
          <Form.Label className="fs-lg-7 text-neutral-700">收件人電話</Form.Label>
          <Controller
            name="recipient.phone"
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
                  id="recipient-phone"
                  placeholder="ex: 0912-123-123"
                  className={clsx('form-control fs-sm fs-lg-8 checkout-form-control', error && 'is-invalid')}
                />
                <FieldError error={error} />
              </>
            )}
          />
        </Form.Group>

        <Form.Group controlId="recipient-address">
          <Form.Label className="fs-lg-7 text-neutral-700">收件人地址</Form.Label>
          <Form.Control
            type="text"
            placeholder="請填寫收件地址"
            {...register('recipient.address')}
            isInvalid={errors.recipient?.address}
          />
          <FieldError error={errors.recipient?.address} />
        </Form.Group>

        <fieldset>
          <legend className="fs-8 fs-lg-7 text-neutral-700">運送方式</legend>
          <Form.Check
            type="radio"
            {...register('shipping.method')}
            label={homeDeliveryOption.label}
            value={homeDeliveryOption.value}
            id="shipping-method-home-delivery"
          />
        </fieldset>
      </div>
    </fieldset>
  );
}
