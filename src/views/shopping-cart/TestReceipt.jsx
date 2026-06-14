import { CARRIER_OPTIONS, RECEIPT_OPTIONS, receiptOptions } from '@/const/guestConst';
import { Form } from 'react-bootstrap';
import { useFormContext, useWatch } from 'react-hook-form';

export default function TestReceipt() {
  const {
    formState: { errors },
    register,
  } = useFormContext();
  const receiptType = useWatch({ name: 'receipt.type' });

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">發票資訊</legend>

      <Form.Group controlId="test-receipt-type">
        <Form.Label className="fs-lg-7 text-neutral-700">發票類型</Form.Label>

        <Form.Select {...register('receipt.type')} id="test-receipt-type" isInvalid={errors.receipt?.type}>
          {receiptOptions.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Form.Select>

        {errors.receipt?.type?.message && (
          <Form.Control.Feedback type="invalid">{errors.receipt?.type?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      {receiptType === RECEIPT_OPTIONS.INDIVIDUAL && <IndividualReceipt />}
      {receiptType === RECEIPT_OPTIONS.COMPANY && <CompanyReceipt />}
    </fieldset>
  );
}

function IndividualReceipt() {
  const {
    formState: { errors },
    register,
  } = useFormContext();
  const carrierType = useWatch({ name: 'receipt.details.carrier' });

  return (
    <>
      <Form.Check
        type="radio"
        {...register('receipt.details.carrier')}
        label="無載具"
        value="none"
        id="test-carrier-none"
      />
      <Form.Check
        type="radio"
        {...register('receipt.details.carrier')}
        label="手機載具條碼"
        value="mobile"
        id="test-carrier-mobile"
      />

      {carrierType === CARRIER_OPTIONS.MOBILE && (
        <Form.Group controlId="test-mobile-barcode">
          <Form.Label className="fs-lg-7 text-neutral-700">手機條碼</Form.Label>
          <Form.Control
            type="text"
            {...register('receipt.details.mobileBarcode')}
            isInvalid={errors.receipt?.details?.mobileBarcode}
          />

          {errors.receipt?.details?.mobileBarcode?.message && (
            <Form.Control.Feedback type="invalid">
              {errors.receipt?.details?.mobileBarcode?.message}
            </Form.Control.Feedback>
          )}
        </Form.Group>
      )}
    </>
  );
}

function CompanyReceipt() {
  const {
    formState: { errors },
    register,
  } = useFormContext();

  return (
    <>
      <Form.Group controlId="test-ubn">
        <Form.Label className="fs-lg-7 text-neutral-700">統一編號</Form.Label>

        <Form.Control type="text" {...register('receipt.details.ubn')} isInvalid={errors.receipt?.details?.ubn} />

        {errors.receipt?.details?.ubn?.message && (
          <Form.Control.Feedback type="invalid">{errors.receipt?.details?.ubn?.message}</Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group controlId="test-company-name">
        <Form.Label className="fs-lg-7 text-neutral-700">公司名稱</Form.Label>

        <Form.Control
          type="text"
          {...register('receipt.details.companyName')}
          isInvalid={errors.receipt?.details?.companyName}
        />

        {errors.receipt?.details?.companyName?.message && (
          <Form.Control.Feedback type="invalid">{errors.receipt?.details?.companyName?.message}</Form.Control.Feedback>
        )}
      </Form.Group>
    </>
  );
}
