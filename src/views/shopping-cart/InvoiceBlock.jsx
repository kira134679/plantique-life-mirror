import { invoiceOptions } from '@/const/guestConst';
import clsx from 'clsx';
import { useEffect } from 'react';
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

  const invoiceType = useWatch({ control, name: 'receipt.type' });

  // 當選擇發票類型時，自動 focus 到對應欄位
  useEffect(() => {
    if (invoiceType === '雲端載具') {
      setFocus('mobileBarcode');
    } else if (invoiceType === '統一編號') {
      setFocus('ubn');
    }
  }, [invoiceType, setFocus]);

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">
        發票類型 <span className="text-danger">*</span>
      </legend>
      <div>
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
                  (errors.invoice || (!errors.invoice && dirtyFields.invoice)) && 'zod-validated',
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
                    errors.invoice && 'is-invalid',
                    !errors.invoice && dirtyFields.invoice && 'is-valid',
                  )}
                >
                  {(field.value && <span className="text-neutral-700">{field.value}</span>) || '請選擇發票類型'}
                </Dropdown.Toggle>
                <Dropdown.Menu className="w-100">
                  {invoiceOptions.map(option => (
                    <Dropdown.Item key={option} eventKey={option} className="fs-sm fs-lg-8">
                      {option}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
              {errors.invoice?.message && <div className="fs-sm text-danger mt-1">{errors.invoice?.message}</div>}
            </>
          )}
        />
      </div>
      {/* 條件顯示：載具欄位 */}
      {invoiceType === '雲端載具' && (
        <div className="mt-3">
          <label htmlFor="mobile-barcode" className="form-label fs-lg-7 text-neutral-700">
            手機條碼
          </label>
          <input
            {...register('receipt.details.mobileBarcode')}
            type="text"
            className={clsx(
              'form-control fs-sm fs-lg-8',
              errors.mobileBarcode && 'is-invalid',
              !errors.mobileBarcode && dirtyFields.mobileBarcode && 'is-valid',
            )}
            id="mobile-barcode"
            placeholder="請輸入手機條碼"
          />
          {errors.mobileBarcode?.message && (
            <div className="fs-sm text-danger mt-1">{errors.mobileBarcode?.message}</div>
          )}
        </div>
      )}
      {/* 條件顯示：統一編號欄位 */}
      {invoiceType === '統一編號' && (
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
                  errors.ubn && 'is-invalid',
                  !errors.ubn && dirtyFields.ubn && 'is-valid',
                )}
                onAccept={value => onChange(value)}
                mask="00000000"
                placeholder="請輸入統一編號"
              />
            )}
          />
          {errors.ubn?.message && <div className="fs-sm text-danger mt-1">{errors.ubn?.message}</div>}
        </div>
      )}
    </fieldset>
  );
}
