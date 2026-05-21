import clsx from 'clsx';
import { Controller, useFormContext } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function PurchaserBlock() {
  const {
    register,
    control,
    formState: { errors, dirtyFields },
  } = useFormContext();

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
        訂購人資料 <span className="text-danger">*</span>
      </legend>
      <div className="row gx-4 gx-lg-6">
        <div className="col-6">
          <label htmlFor="purchaser-name" className="form-label fs-lg-7 text-neutral-700">
            訂購人姓名
          </label>
          <input
            {...register('purchaser.name')}
            type="text"
            className={clsx(
              'form-control fs-sm fs-lg-8 checkout-form-control',
              errors.purchaserName && 'is-invalid',
              !errors.purchaserName && dirtyFields.purchaserName && 'is-valid',
            )}
            id="purchaser-name"
            placeholder="ex: 王X明"
          />
          {errors.purchaserName?.message && (
            <div className="fs-sm text-danger mt-1">{errors.purchaserName?.message}</div>
          )}
        </div>
        <div className="col-6">
          <label htmlFor="purchaser-phone" className="form-label fs-lg-7 text-neutral-700">
            訂購人電話
          </label>
          <Controller
            name="purchaser.phone"
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <IMaskInput
                id="purchaser-phone"
                inputRef={ref}
                value={value}
                className={clsx(
                  'form-control fs-sm fs-lg-8 checkout-form-control',
                  errors.purchaserPhone && 'is-invalid',
                  !errors.purchaserPhone && dirtyFields.purchaserPhone && 'is-valid',
                )}
                onAccept={value => onChange(value)}
                mask="0000-000-000"
                placeholder="ex: 0912-123-123"
                overwrite={true}
              />
            )}
          />
          {errors.purchaserPhone?.message && (
            <div className="fs-sm text-danger mt-1">{errors.purchaserPhone?.message}</div>
          )}
        </div>
        <div className="col-12 my-3">
          <label htmlFor="purchaser-email" className="form-label fs-lg-7 text-neutral-700">
            訂購人電子郵件
          </label>
          <input
            {...register('purchaser.email')}
            type="email"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.purchaserEmail && 'is-invalid',
              !errors.purchaserEmail && dirtyFields.purchaserEmail && 'is-valid',
            )}
            id="purchaser-email"
            placeholder="ex: plantique@gmail.com"
          />
          {errors.purchaserEmail?.message && (
            <div className="fs-sm text-danger mt-1">{errors.purchaserEmail?.message}</div>
          )}
        </div>
      </div>
    </fieldset>
  );
}
