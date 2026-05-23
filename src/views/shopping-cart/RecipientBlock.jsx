import clsx from 'clsx';
import { Controller, useFormContext } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function RecipientBlock({ recipientChecked }) {
  const {
    register,
    control,
    formState: { errors, dirtyFields },
  } = useFormContext();

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <div className="d-flex">
        <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
          收件人資料 <span className="text-danger">*</span>
        </legend>
        <div className="form-check flex-shrink-0">
          <input
            {...register('recipientChecked')}
            className="form-check-input"
            type="checkbox"
            id="recipient-checked"
          />
          <label className="form-check-label" htmlFor="recipient-checked">
            同訂購人資訊
          </label>
        </div>
      </div>
      <div className="row gx-4 gx-lg-6 gy-3">
        <div className="col-6">
          {/* <label htmlFor="recipient-name" className="form-label fs-lg-7 text-neutral-700">
            收件人姓名
          </label>
          <input
            {...register('recipient.name')}
            type="text"
            className={clsx(
              'form-control fs-sm fs-lg-8 checkout-form-control',
              errors.recipient?.name && 'is-invalid',
              !errors.recipient?.name && dirtyFields.recipient?.name && 'is-valid',
            )}
            disabled={recipientChecked}
            id="recipient-name"
            placeholder="ex: 王X明"
          />
          {errors.recipient?.name?.message && (
            <div className="fs-sm text-danger mt-1">{errors.recipient?.name?.message}</div>
          )} */}
        </div>
        <div className="col-6">
          {/* <label htmlFor="recipient-phone" className="form-label fs-lg-7 text-neutral-700">
            收件人電話
          </label>
          <Controller
            name="recipient.phone"
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <IMaskInput
                id="recipient-phone"
                inputRef={ref}
                value={value}
                className={clsx(
                  'form-control fs-sm fs-lg-8 checkout-form-control',
                  errors.recipient?.phone && 'is-invalid',
                  !errors.recipient?.phone && dirtyFields.recipient?.phone && 'is-valid',
                )}
                disabled={recipientChecked}
                onAccept={value => onChange(value)}
                mask="0000-000-000"
                placeholder="ex: 0912-123-123"
                overwrite={true}
              />
            )}
          />
          {errors.recipient?.phone?.message && (
            <div className="fs-sm text-danger mt-1">{errors.recipient?.phone?.message}</div>
          )} */}
        </div>
        <div className="col-12">
          <label htmlFor="recipient-email" className="form-label fs-lg-7 text-neutral-700">
            收件人電子郵件
          </label>
          <input
            {...register('recipient.email')}
            type="email"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.recipient?.email && 'is-invalid',
              !errors.recipient?.email && dirtyFields.recipient?.email && 'is-valid',
            )}
            disabled={recipientChecked}
            id="recipient-email"
            placeholder="ex: plantique@gmail.com"
          />
          {errors.recipient?.email?.message && (
            <div className="fs-sm text-danger mt-1">{errors.recipient?.email?.message}</div>
          )}
        </div>
        <div className="col-12">
          {/* <label htmlFor="recipient-address" className="form-label fs-lg-7 text-neutral-700">
            收件人地址
          </label>
          <input
            {...register('recipient.address')}
            type="text"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.recipient?.address && 'is-invalid',
              !errors.recipient?.address && dirtyFields.recipient?.address && 'is-valid',
            )}
            id="recipient-address"
            placeholder="請填寫收件地址"
          />
          {errors.recipient?.address?.message && (
            <div className="fs-sm text-danger mt-1">{errors.recipient?.address?.message}</div>
          )} */}
        </div>
      </div>
    </fieldset>
  );
}
