import { Form } from 'react-bootstrap';

export default function FieldError({ error }) {
  if (!error?.message) return null;

  return (
    <Form.Control.Feedback type="invalid" className="d-block">
      {error.message}
    </Form.Control.Feedback>
  );
}
