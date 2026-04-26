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
    <section className="border border-2 p-4 p-lg-6">
      <div className="d-flex">
        <h6 className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
          收件人資料 <span className="text-danger">*</span>
        </h6>
        <div className="form-check ms-auto">
          <input
            {...register('recipientChecked')}
            className="form-check-input"
            type="checkbox"
            value=""
            id="recipient-checked"
          />
          <label className="form-check-label" htmlFor="recipient-checked">
            同訂購人資訊
          </label>
        </div>
      </div>
      <div>
        <div className="d-flex gap-4 gap-lg-6 mb-3">
          <div className="flex-grow-1">
            <label htmlFor="recipient-name" className="form-label fs-lg-7 text-neutral-700">
              收件人姓名
            </label>
            <input
              {...register('recipientName')}
              type="text"
              className={clsx(
                'form-control fs-sm fs-lg-8 checkout-form-control',
                errors.recipientName && 'is-invalid',
                !errors.recipientName && dirtyFields.recipientName && 'is-valid',
              )}
              disabled={recipientChecked}
              id="recipient-name"
              placeholder="ex: 王X明"
            />
            <div className="fs-sm text-danger mt-1">{errors.recipientName?.message}</div>
          </div>
          <div className="flex-grow-1">
            <label htmlFor="recipient-phone" className="form-label fs-lg-7 text-neutral-700">
              收件人電話
            </label>
            <Controller
              name="recipientPhone"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <IMaskInput
                  id="recipient-phone"
                  inputRef={ref}
                  value={value}
                  className={clsx(
                    'form-control fs-sm fs-lg-8 checkout-form-control',
                    errors.recipientPhone && 'is-invalid',
                    !errors.recipientPhone && dirtyFields.recipientPhone && 'is-valid',
                  )}
                  disabled={recipientChecked}
                  onAccept={value => onChange(value)}
                  mask="0000-000-000"
                  placeholder="ex: 0912-123-123"
                  overwrite={true}
                />
              )}
            />
            <div className="fs-sm text-danger mt-1">{errors.recipientPhone?.message}</div>
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="recipient-email" className="form-label fs-lg-7 text-neutral-700">
            收件人電子郵件
          </label>
          <input
            {...register('recipientEmail')}
            type="email"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.recipientEmail && 'is-invalid',
              !errors.recipientEmail && dirtyFields.recipientEmail && 'is-valid',
            )}
            disabled={recipientChecked}
            id="recipient-email"
            placeholder="ex: plantique@gmail.com"
          />
          <div className="fs-sm text-danger mt-1">{errors.recipientEmail?.message}</div>
        </div>
        <div className="flex-grow-1 mb-3">
          <label htmlFor="recipient-address" className="form-label fs-lg-7 text-neutral-700">
            收件人地址
          </label>
          <input
            {...register('recipientAddress')}
            type="text"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.recipientAddress && 'is-invalid',
              !errors.recipientAddress && dirtyFields.recipientAddress && 'is-valid',
            )}
            id="recipient-address"
            placeholder="請填寫收件地址"
          />
          <div className="fs-sm text-danger mt-1">{errors.recipientAddress?.message}</div>
        </div>
      </div>
    </section>
  );
}
