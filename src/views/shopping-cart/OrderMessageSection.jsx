import { ORDER_MESSAGE_MAX_LENGTH } from '@/const/guestConst';
import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';

export default function OrderMessageSection() {
  const {
    formState: { errors },
    register,
  } = useFormContext();

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">備註</legend>

      <Form.Group controlId="order-message">
        <Form.Label className="visually-hidden">有特別需求嗎？請告訴我們！</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          {...register('message')}
          className="fs-sm fs-lg-8"
          placeholder={`有特別需求嗎？請告訴我們！（選填，最多 ${ORDER_MESSAGE_MAX_LENGTH} 字）`}
          isInvalid={errors.message?.message}
        />
        {errors.message?.message && (
          <Form.Control.Feedback type="invalid">{errors.message?.message}</Form.Control.Feedback>
        )}
      </Form.Group>
    </fieldset>
  );
}
