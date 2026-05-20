// import { useEffect } from 'react';
// import css from '../Modal/Modal.module.css';
// import { createPortal } from 'react-dom';

/////////////////////
//////////////////////Компонент модального вікна, Кнопка закриття, Закриття по кліку на фон//////////////////////

// export default function Modal({ onClose }: ModalProps) {
//   const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
//     if (event.target === event.currentTarget) {
//       onClose();
//     }
//   };

//   return createPortal(
//     <div className={css.backdrop} onClick={handleBackdropClick}>
//       <div className={css.modal}>
//         <button
//           className={css.closeButton}
//           onClick={onClose}
//           aria-label="Close modal"
//         >
//           &times;
//         </button>

//         <h2>Modal Title</h2>
//         <p>This is some content inside the modal.</p>
//       </div>
//     </div>,
//     document.body
//   );
// }
///////////////////////////////////Компонент модального вікна, Кнопка закриття, Закриття по кліку на фон, Закриття по Escape/////////////////////////

// export default function Modal({ onClose }: ModalProps) {
//   const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
//     if (event.target === event.currentTarget) {
//       onClose();
//     }
//   };

//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') {
//         onClose();
//       }
//     };

//     document.addEventListener('keydown', handleKeyDown);

//     return () => {
//       document.removeEventListener('keydown', handleKeyDown);
//     };
//   }, [onClose]);

//   return createPortal(
//     <div
//       className={css.backdrop}
//       onClick={handleBackdropClick}
//       role="dialog"
//       aria-modal="true"
//     >
//       <div className={css.modal}>
//         <button
//           className={css.closeButton}
//           onClick={onClose}
//           aria-label="Close modal"
//         >
//           &times;
//         </button>

//         <h2>Modal Title</h2>
//         <p>This is some content inside the modal.</p>
//       </div>
//     </div>,
//     document.body
//   );
// }
////////////////////////////////////////Заборона прокрутки фону//////////////

// interface ModalProps {
//   onClose: () => void;
//   //////Повторне використання модалки/////
//   children: React.ReactNode;
//   /////////////////////
// }
// export default function Modal({ onClose, children }: ModalProps) {
//   const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
//     if (event.target === event.currentTarget) {
//       onClose();
//     }
//   };

//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') {
//         onClose();
//       }
//     };

//     document.addEventListener('keydown', handleKeyDown);
//     ////////////////////Заборона прокрутки фону//////
//     document.body.style.overflow = 'hidden';
//     //////////////////////////
//     return () => {
//       document.removeEventListener('keydown', handleKeyDown);
//       ////////////////////Заборона прокрутки фону//////
//       document.body.style.overflow = '';
//       ///////////////////////////////////
//     };
//   }, [onClose]);

//   return createPortal(
//     <div
//       className={css.backdrop}
//       onClick={handleBackdropClick}
//       role="dialog"
//       aria-modal="true"
//     >
//       <div className={css.modal}>
//         <button
//           className={css.closeButton}
//           onClick={onClose}
//           aria-label="Close modal"
//         >
//           &times;
//         </button>
//         {/* Тут рендериться переданий вміст із пропса children */}

//         {children}

//         <h2>Modal Title</h2>
//         <p>This is some content inside the modal.</p>
//       </div>
//     </div>,
//     document.body
//   );
// }
////////////////////////////////////////
