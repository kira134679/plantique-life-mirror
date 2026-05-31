import clsx from 'clsx';
import { createContext, useContext, useId } from 'react';
import { Collapse, ListGroup, ListGroupItem } from 'react-bootstrap';
import { useFormContext, useWatch } from 'react-hook-form';

const RadioAccordionContext = createContext(null);

function RadioAccordion({ children, className, name }) {
  return (
    <RadioAccordionContext.Provider value={name ?? ''}>
      <ListGroup className={className}>{children}</ListGroup>
    </RadioAccordionContext.Provider>
  );
}

function RadioAccordionItem({ children, label, value }) {
  const name = useContext(RadioAccordionContext);
  const { register } = useFormContext();
  const watchedValue = useWatch({ name });
  const radioId = useId();

  return (
    <ListGroupItem className="p-0">
      <div className={clsx('form-check mb-0 py-3 px-4 position-relative', watchedValue === value && 'bg-primary-50')}>
        <label htmlFor={radioId} className="form-check-label ms-2 stretched-link">
          {label}
        </label>
        <input type="radio" {...register(name)} value={value} id={radioId} className="form-check-input ms-0" />
      </div>
      <Collapse in={watchedValue === value}>
        <div className="border-top">
          <div className="py-3 px-4">{children}</div>
        </div>
      </Collapse>
    </ListGroupItem>
  );
}

RadioAccordion.Item = RadioAccordionItem;

export default RadioAccordion;
