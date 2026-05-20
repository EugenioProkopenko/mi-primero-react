// Pagination.tsx

// Особливість імпорту бібліотеки react-paginate у Vite версії 8+.
// Нам потрібно отримати саме React-компонент,
// тому що імпорт повертає об’єкт форми { default: компонент }.
import ReactPaginateModule from 'react-paginate';
import type { ReactPaginateProps } from 'react-paginate';
import type { ComponentType } from 'react';
import css from './Pagination.module.css';

// Оголошуємо додатковий тип, який описує те, що ми імпортували.
// Це об’єкт форми { default: компонент }.
type ModuleWithDefault<T> = { default: T };

// У змінну отримуємо значення з властивості default.
// За допомогою as додаємо всю оригінальну типізацію ReactPaginateProps.
const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

// Описуємо пропси
interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (nextPage: number) => void;
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  //Розберемо призначення всіх пропсів компонента ReactPaginate:///
  ///1. pageCount:

  // Вказує загальну кількість сторінок. Це потрібно для того, щоб компонент знав, скільки сторінок потрібно відобразити.
  // В нашому випадку це має бути кількість сторінок, яку ви отримуєте від сервера або підраховуєте на основі загальної кількості елементів та кількості елементів на сторінці.

  // 2. pageRangeDisplayed:

  // Визначає, скільки сторінок відображатиметься у навігаційній панелі пагінації. Наприклад, якщо встановити pageRangeDisplayed={5}, компонент відобразить 5 сторінок навігації одночасно.

  // 3. marginPagesDisplayed:

  // Вказує кількість сторінок, які будуть відображатися на початку і в кінці пагінації. Наприклад, якщо ви встановите marginPagesDisplayed={1}, це означає, що будуть показані перша і остання сторінки, незалежно від того, яка поточна сторінка.

  // 4. onPageChange:

  // Це колбек, який викликається при зміні сторінки. Він отримує об'єкт, в якому є значення selected – індекс вибраної сторінки (починаючи з 0). Ви використовуєте це значення для оновлення стану, наприклад, щоб змінити поточну сторінку.
  // В цьому прикладі onPageChange={({ selected }) => setCurrentPage(selected + 1)} означає, що кожного разу, коли сторінка змінюється, викликається функція, яка оновлює currentPage (пам'ятаємо, що selected починається з 0, а сторінки у додатку можуть починатися з 1).

  // 5. forcePage:

  // Цей пропс дозволяє вручну контролювати поточну сторінку. Якщо ви хочете, щоб пагінація відображала певну сторінку незалежно від того, скільки разів користувач клікав на кнопки переходу, треба передати цей пропс.

  // 6. containerClassName:

  // Визначає клас для контейнера пагінації. Це дозволяє стилізувати пагінацію за допомогою CSS. У даному прикладі це css.pagination, що буде застосовувати стилі, визначені в файлі CSS.

  // 7. activeClassName:

  // Визначає клас для активної сторінки. Тобто, коли користувач знаходиться на певній сторінці, цей клас буде застосований до її кнопки. Це дозволяє стилізувати активну сторінку. Наприклад, css.active може бути стилем для виділення поточної сторінки.

  // 8. nextLabel:

  // Визначає текст або символ, який буде відображатися на кнопці "Наступна сторінка". У цьому випадку "→".

  // 9. previousLabel:

  // Визначає текст або символ для кнопки "Попередня сторінка". У цьому випадку "←".

  //
  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      forcePage={currentPage - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
