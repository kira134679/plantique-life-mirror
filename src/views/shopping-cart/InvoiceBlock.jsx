import { receiptOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { Dropdown } from 'react-bootstrap';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function InvoiceBlock({ invoiceToggleRef }) {
  const {
    register,
    control,
    formState: { errors, dirtyFields },
    setFocus,
  } = useFormContext();

  // const invoiceType = useWatch({ control, name: 'receipt.type' });

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
        發票類型 <span className="text-danger">*</span>
      </legend>
      {/* <div>
        <label htmlFor="invoice-type" className="form-label fs-lg-7 text-neutral-700">
          選擇發票類型
        </label>
        <Controller
          name="receipt.type"
          control={control}
          render={({ field }) => (
            <>
              <Dropdown
                className={clsx(
                  'checkout-dropdown',
                  (errors.receipt?.type || (!errors.receipt?.type && dirtyFields.receipt?.type)) && 'zod-validated',
                )}
                onSelect={field.onChange}
                onToggle={isOpen => {
                  if (!isOpen) {
                    field.onBlur(); // 手動觸發 onBlur，讓 RHF 知道欄位被摸過了
                  }
                }}
              >
                <Dropdown.Toggle
                  id="invoice-type"
                  ref={invoiceToggleRef}
                  variant=""
                  className={clsx(
                    'border w-100 text-start text-neutral-500 fs-sm fs-lg-8',
                    errors.receipt?.type && 'is-invalid',
                    !errors.receipt?.type && dirtyFields.receipt?.type && 'is-valid',
                  )}
                >
                  {(field.value && <span className="text-neutral-700">{field.value}</span>) || '請選擇發票類型'}
                </Dropdown.Toggle>
                <Dropdown.Menu className="w-100">
                  {receiptOptions.map(option => (
                    <Dropdown.Item key={option} eventKey={option} className="fs-sm fs-lg-8">
                      {option}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
              {errors.receipt?.type?.message && (
                <div className="fs-sm text-danger mt-1">{errors.receipt?.type?.message}</div>
              )}
            </>
          )}
        />
      </div> */}

      {/* <div className="mt-3">
        <div className="form-check">
          <input
            {...register('receipt.details.carrier')}
            className="form-check-input"
            type="radio"
            value={'none'}
            id="radioDefault1"
          />
          <label className="form-check-label" htmlFor="radioDefault1">
            無載具
          </label>
        </div>
        <div className="form-check">
          <input
            {...register('receipt.details.carrier')}
            className="form-check-input"
            type="radio"
            value={'mobile'}
            id="radioDefault2"
          />
          <label className="form-check-label" htmlFor="radioDefault2">
            手機載具條碼
          </label>
        </div>
      </div> */}

      <div className="mt-3">
        <label htmlFor="mobile-barcode" className="form-label fs-lg-7 text-neutral-700">
          手機條碼
        </label>
        <input
          {...register('receipt.details.mobileBarcode')}
          type="text"
          className={clsx(
            'form-control fs-sm fs-lg-8',
            errors.receipt?.details?.mobileBarcode && 'is-invalid',
            !errors.receipt?.details?.mobileBarcode && dirtyFields.receipt?.details?.mobileBarcode && 'is-valid',
          )}
          id="mobile-barcode"
          placeholder="請輸入手機條碼"
        />
        {errors.receipt?.details?.mobileBarcode?.message && (
          <div className="fs-sm text-danger mt-1">{errors.receipt?.details?.mobileBarcode?.message}</div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="ubn" className="form-label fs-lg-7 text-neutral-700">
          統一編號
        </label>
        <Controller
          name="receipt.details.ubn"
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <IMaskInput
              id="ubn"
              inputRef={ref}
              value={value}
              className={clsx(
                'form-control fs-sm fs-lg-8',
                errors.receipt?.details?.ubn && 'is-invalid',
                !errors.receipt?.details?.ubn && dirtyFields.receipt?.details?.ubn && 'is-valid',
              )}
              onAccept={value => onChange(value)}
              mask="00000000"
              placeholder="請輸入統一編號"
            />
          )}
        />
        {errors.receipt?.details?.ubn?.message && (
          <div className="fs-sm text-danger mt-1">{errors.receipt?.details?.ubn?.message}</div>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="company-name" className="form-label">
          公司名稱
        </label>
        <input {...register('receipt.details.companyName')} type="text" id="company-name" className="form-control" />
        {errors.receipt?.details?.companyName?.message && (
          <div className="fs-sm text-danger mt-1">{errors.receipt?.details?.companyName?.message}</div>
        )}
      </div>
    </fieldset>
  );
}
