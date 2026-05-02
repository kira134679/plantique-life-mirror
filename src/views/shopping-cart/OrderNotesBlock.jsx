import { useFormContext } from 'react-hook-form';

export default function OrderNotesBlock() {
  const { register } = useFormContext();

  return (
    <section className="border border-2 p-4 p-lg-6">
      <h6 className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">給店家留言</h6>
      <div className="mb-2">
        <label htmlFor="checkout-notes-text" className="form-label visually-hidden">
          備註
        </label>
        <textarea
          {...register('message')}
          className="form-control fs-sm fs-lg-8"
          id="checkout-notes-text"
          rows="3"
          placeholder="請輸入留言"
        ></textarea>
      </div>
    </section>
  );
}
