import { useFormContext } from 'react-hook-form';

export default function OrderNotesBlock() {
  const { register } = useFormContext();

  return (
    <fieldset className="border border-2 p-4 p-lg-6">
      <legend className="h6 fs-lg-5 text-primary-700 mb-4 mb-lg-8">給店家留言</legend>
      <div className="mb-2">
        <label htmlFor="order-notes" className="form-label visually-hidden">
          給店家留言
        </label>
        <textarea
          {...register('message')}
          className="form-control fs-sm fs-lg-8"
          id="order-notes"
          rows="3"
          placeholder="請輸入留言"
        ></textarea>
      </div>
    </fieldset>
  );
}
