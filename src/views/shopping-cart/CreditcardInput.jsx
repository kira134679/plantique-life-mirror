import Button from '@/components/Button';
import clsx from 'clsx';
import IMask from 'imask';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

export default function CreditcardInput({ control, errors, dirtyFields, setFocus }) {
  const [isCvcVisible, setIsCvcVisible] = useState(false);

  return (
    <div className="mt-4">
      <div className="mb-2">
        <label htmlFor="card-number" className="form-label fs-lg-7 text-neutral-700">
          信用卡卡號
        </label>
        <div>
          <Controller
            name="payment.details.cardNumber"
            control={control}
            render={({ field: { onChange, value, ref } }) => (
              <IMaskInput
                id="card-number"
                inputRef={ref}
                value={value}
                className={clsx(
                  'form-control cart-card-number fs-sm fs-lg-8',
                  errors.cardNumber && 'is-invalid',
                  !errors.cardNumber && dirtyFields.cardNumber && 'is-valid',
                )}
                // IMask 的 onAccept 會回傳 value 和 mask 實例
                onAccept={value => onChange(value)}
                // 當 Mask 填滿時觸發
                onComplete={() => {
                  // 讓下一個欄位 (Expiry Date) 取得焦點
                  setFocus('cardExp');
                }}
                // IMask 的設定
                mask="0000-0000-0000-0000"
                placeholder="****-****-****-****"
                overwrite={true} // 是否覆蓋模式
              />
            )}
          />
          <div className="fs-sm text-danger mt-1">{errors.payment?.details?.cardNumber?.message}</div>
        </div>
      </div>
      <div className="d-flex gap-4 gap-lg-6">
        <div>
          <label htmlFor="card-exp" className="form-label fs-lg-7 text-neutral-700">
            卡片有效期限
          </label>
          <div>
            <Controller
              name="payment.details.expirationDate"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <IMaskInput
                  id="card-exp"
                  inputRef={ref}
                  value={value}
                  className={clsx(
                    'form-control cart-card-exp fs-sm fs-lg-8',
                    errors.cardExp && 'is-invalid',
                    !errors.cardExp && dirtyFields.cardExp && 'is-valid',
                  )}
                  onAccept={value => onChange(value)}
                  // 填滿後跳去 CVC
                  onComplete={() => {
                    setFocus('cardCvc');
                  }}
                  mask="MM/YY"
                  blocks={{
                    MM: { mask: IMask.MaskedRange, from: 1, to: 12 },
                    YY: { mask: IMask.MaskedRange, from: 25, to: 99 },
                  }}
                  placeholder="MM/YY"
                  overwrite={true}
                />
              )}
            />
            <div className="fs-sm text-danger mt-1">{errors.payment?.details?.expirationDate?.message}</div>
          </div>
        </div>
        <div>
          <label htmlFor="card-cvc" className="form-label fs-lg-7 text-neutral-700">
            背面末三碼
          </label>
          <div className="position-relative">
            <Controller
              name="payment.details.cvc"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <IMaskInput
                  id="card-cvc"
                  inputRef={ref}
                  value={value}
                  type={isCvcVisible ? 'text' : 'password'}
                  className={clsx(
                    'form-control cart-card-cvc fs-sm fs-lg-8',
                    errors.payment?.details?.cvc && 'is-invalid',
                    !errors.payment?.details?.cvc && dirtyFields.payment?.details?.cvc && 'is-valid',
                    !errors.payment?.details?.cvc && !dirtyFields.payment?.details?.cvc && 'unvalidated',
                  )}
                  onAccept={value => onChange(value)}
                  mask="000"
                  placeholder="CVC"
                  overwrite={true}
                />
              )}
            />
            <Button
              type="button"
              className={clsx(
                'cart-custom-icon-btn',
                !errors.payment?.details?.cvc && !dirtyFields.payment?.details?.cvc && 'unvalidated',
              )}
              onClick={() => setIsCvcVisible(!isCvcVisible)}
            >
              <span className="d-block material-symbols-rounded">{isCvcVisible ? 'visibility_off' : 'visibility'}</span>
            </Button>
          </div>
          <div className="fs-sm text-danger mt-1">{errors.payment?.details?.cvc?.message}</div>
        </div>
      </div>
    </div>
  );
}
