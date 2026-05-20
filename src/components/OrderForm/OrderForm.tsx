// src/components/OrderForm.tsx

// interface OrderFormProps {
//   onSubmit: (value: string) => void;
// }

// export default function OrderForm({ onSubmit }: OrderFormProps) {
//   const handleSubmit = (formData: FormData) => {
//     //     const username = formData.get('username') as string;
//     //     onSubmit(username);
//     ///////////////////////////////////////////////////////////////////////
//     const velues = Object.fromEntries(formData);
//     console.log(velues);
//   };

//   return (
//     <form action={handleSubmit}>
//       <input type="text" name="username" />
//       <button type="submit">Place order</button>
//     </form>
//   );
// }
/////////////////////////////////радіокнопки/////////////////////////////////
// export default function OrderForm() {
//   const handleOrder = (formData: FormData) => {
//     const delivery = formData.get('delivery') as string;
//     console.log('Delivery:', delivery);
//   };

//   return (
//     <form action={handleOrder}>
//       <fieldset>
//         <legend>Delivery method:</legend>

//         <label>
//           <input type="radio" name="delivery" value="pickup" defaultChecked />
//           Pickup
//         </label>
//         <label>
//           <input type="radio" name="delivery" value="courier" />
//           Courier
//         </label>
//         <label>
//           <input type="radio" name="delivery" value="drone" />
//           Drone delivery
//         </label>
//       </fieldset>

//       <button type="submit">Place order</button>
//     </form>
//   );
// }
//////////////////////////////Чекбокси//////////////////////////
// export default function OrderForm() {
//   const handleOrder = (formData: FormData) => {
//     const restrictions = formData.getAll('restrictions') as string[];
//     console.log('Dietary restrictions:', restrictions);
//   };

//   return (
//     <form action={handleOrder}>
//       <fieldset>
//         <legend>Dietary restrictions:</legend>
//         <label>
//           <input type="checkbox" name="restrictions" value="vegan" />
//           Vegan
//         </label>
//         <label>
//           <input type="checkbox" name="restrictions" value="gluten-free" />
//           Gluten-free
//         </label>
//         <label>
//           <input type="checkbox" name="restrictions" value="nut-free" />
//           Nut-free
//         </label>
//       </fieldset>

//       <button type="submit">Submit</button>
//     </form>
//   );
// }
//////////////////////////////////////Випадаючий список//////////////
// import { useId } from 'react';

// export default function OrderForm() {
//   const selectId = useId();

//   const handleOrder = (formData: FormData) => {
//     const deliveryTime = formData.get('deliveryTime') as string;
//     console.log('Preferred delivery time:', deliveryTime);
//   };

//   return (
//     <form action={handleOrder}>
//       <label htmlFor={selectId}>Preferred delivery time</label>
//       <select name="deliveryTime" id={selectId} defaultValue="">
//         <option value="">-- Choose delivery time --</option>
//         <option value="morning">Morning (8:00–12:00)</option>
//         <option value="afternoon">Afternoon (12:00–16:00)</option>
//         <option value="evening">Evening (16:00–20:00)</option>
//       </select>

//       <button type="submit">Place order</button>
//     </form>
//   );
// }
////////////////////////////////////////////////////////////////////
import { useId } from 'react';
import { Formik, Form, Field, type FormikHelpers } from 'formik';
import css from './OrderForm.module.css';
interface InitialValues {
  username: string;
  email: string;
}
const OrderInitialValues: InitialValues = {
  username: 'Test',
  email: 'qwe@qwe.com',
};
export default function OrderForm() {
  const fieldId = useId();
  const handleSabmit = (
    value: InitialValues,
    formikHelper: FormikHelpers<InitialValues>
  ) => {
    console.log(value);
    console.log(formikHelper.resetForm);
  };

  return (
    <Formik initialValues={OrderInitialValues} onSubmit={handleSabmit}>
      <Form className={css.form}>
        <fieldset className={css.fieldset}>
          <legend className={css.legend}>Client Info</legend>

          <label className={css.label} htmlFor={`${fieldId}-username`}>
            Name
          </label>
          <Field
            className={css.field}
            type="text"
            name="username"
            id={`${fieldId}-username`}
          />

          <label className={css.label} htmlFor={`${fieldId}-email`}>
            Email
          </label>
          <Field
            className={css.field}
            type="email"
            name="email"
            id={`${fieldId}-email`}
          />
        </fieldset>
        /* ///////////////Тип полів.Випадаючий список///////////// */
        <label htmlFor={`${fieldId}-deliveryTime`}>
          Preferred delivery time
        </label>
        <Field as="select" name="deliveryTime" id={`${fieldId}-deliveryTime`}>
          <option value="">-- Choose delivery time --</option>
          <option value="morning">Morning (8:00–12:00)</option>
          <option value="afternoon">Afternoon (12:00–16:00)</option>
          <option value="evening">Evening (16:00–20:00)</option>
        </Field>
        ////////////////////////////Радіокнопки////////////////////////////////
        <label>
          <Field type="radio" name="delivery" value="pickup" />
          Pickup
        </label>
        <label>
          <Field type="radio" name="delivery" value="courier" />
          Courier
        </label>
        <label>
          <Field type="radio" name="delivery" value="drone" />
          Drone delivery
        </label>
        <button className={css.btn} type="submit">
          Place order
        </button>
      </Form>
    </Formik>
  );
}
