// src/App.tsx

// import type { Article } from './types/article';
// import SearchForm from './SearchForm/SearchForm';
// import { getArticles } from './api/ArticleServices';
// import ArticleList from './ArticleList/ArticleList';
import OrderForm from './OrderForm/OrderForm';
// import MyComponent from './MyComponent/MyComponent';
import { useState } from 'react';
import axios from 'axios';

// import { useState } from 'react';
// import ClickCounter from './ClickCounter';

// export default function App() {
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => {
//     setClicks(clicks + 1);
//   };

//   return (
//     <>
//       <ClickCounter value={clicks} onUpdate={handleClick} />
//       <ClickCounter value={clicks} onUpdate={handleClick} />
//     </>
//   );
// }
//////////////////////////////////////////////////////////////////////////////////////////////
// import { useState } from 'react';

// export default function App() {
//   const [count, setCount] = useState(0);
//   const [isOpen, setIsOpen] = useState(false);

//   const handleClick = () => {
//     setCount(count + 1);
//   };

//   const toggleMessage = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       <button onClick={handleClick}>Clicked: {count}</button>
//       <button onClick={toggleMessage}>
//         {isOpen ? 'Hide message' : 'Show message'}
//       </button>

//       {isOpen && <p>🎉 Surprise! You toggled me.</p>}
//     </>
//   );
// }
////////////////////////////////////////////////////////////////////////////////////////
// src/App.tsx

// import { useState } from 'react';

// interface Values {
//   x: number;
//   y: number;
// }

// export default function App() {
//   const [values, setValues] = useState<Values>({ x: 0, y: 0 });
//   const updateX = () => {
//     setValues({ ...values, x: values.x + 1 });
//   };
//   const updateY = () => {
//     setValues({ ...values, y: values.y + 1 });
//   };

//   return (
//     <div>
//       <p>
//         x: {values.x}, y: {values.y}
//       </p>
//       <button onClick={updateX}>Update x {values.x}</button>
//       <button onClick={updateY}>Update y {values.y}</button>
//     </div>
//   );
// }
//////////////////////////////////////////////////////////////////////////////////////////

// const items = [
//   { title: 'title - 1', description: 'big querty' },
//   { title: 'title - 2', description: 'big querty' },
//   { title: 'title - 3', description: 'big querty' },
//   { title: 'title - 4', description: 'big querty' },
//   { title: 'title - 5', description: 'big querty' },
// ];
// import { useState } from 'react';
// import Acordion from './Acardion/Acardion';

// export default function App() {
//   const [counter, setCounter] = useState(0);

//   const handleClick = () => {
//     setCounter(counter + 1);
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>Click my</button>
//       <hr />
//       <Acordion items={items} />
//     </div>
//   );
// }
/////////////////////////////////Форми та ефекти//////////////////////
// src/components/App.tsx

// export default function App() {
//   const [articles, setArticles] = useState<Article[]>([]);
//   const [isLouding, setIsLouding] = useState(false);
//   const [isError, setIsError] = useState(false);
//   const [person, setPerson] = useState(null);
//   const [count, setCount] = useState(1);
//   const handleSearch = async (topic: string) => {
//     try {
//       setIsError(false);
//       setIsLouding(true);
//       const data = await getArticles(topic);
//       setArticles(data);
//     } catch {
//       setIsError(true);
//     } finally {
//       setIsLouding(false);
//     }
//   };
//   useEffect(() => {
//     console.log('You can see me only once!');
//   }, []);

//   return (
//     <>
//       <h2>The count is {count}</h2>
//       <button onClick={() => setCount(count + 1)}>The count is {count}</button>

//       <h1>Form and HTTP requests</h1>
//       <SearchForm onSearch={handleSearch} />
//       <ArticleList items={articles} />
//       {isLouding && <p>LOUDING...</p>}
//       {isError && <p>OOPS....!</p>}
//       <OrderForm />

//       <MyComponent />

//       <Timer />
//     </>
//   );
// }
//////////////////////////////////Очищення ефектів///////////////////
// src/App.tsx

// import Timer from './Taimer/Timer';

// export default function App() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <>
//       <button onClick={() => setIsOpen(!isOpen)}>
//         {isOpen ? 'Hide timer' : 'Show timer'}
//       </button>
//       {isOpen && <Timer />}
//     </>
//   );
// }
//////////////////////////Компонент модального вікна, Кнопка закриття, Закриття по кліку на фон//////////////

// export default function App() {
//   const [isModalOpen, setModalOpen] = useState(false);
//   const modalOpen = () => setModalOpen(true);
//   const modalClous = () => setModalOpen(false);

//   return (
//     <div>
//       <h1>Main content of the page</h1>
//       <button onClick={modalOpen}>Open modal</button>
//       {isModalOpen && <Modal onClose={modalClous} />}
//     </div>
//   );
// }
/////////////////////Повторне використання////////////
// export default function App() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = () => setIsModalOpen(true);

//   const closeModal = () => setIsModalOpen(false);

//   return (
//     <div>
//       <h1>Main content of the page</h1>
//       <button onClick={openModal}>Open modal</button>
//       {isModalOpen && (
//         <Modal onClose={closeModal}>
//           <h2>Custom Modal Content</h2>
//           <p>This is a reusable modal with dynamic content.</p>
//         </Modal>
//       )}
//     </div>
//   );
// }
///////////////////////////////////

// export default function App() {
//   const [first, setFirst] = useState(0);
//   const [second, setSecond] = useState(0);

//   useEffect(() => {
//     console.log('First updated:', first);
//   }, [first]);

//   useEffect(() => {
//     console.log('Second updated:', second);
//   }, [second]);

//   useEffect(() => {
//     console.log('First or second updated:', first + second);
//   }, [first, second]);

//   return (
//     <>
//       <button onClick={() => setFirst(first + 1)}>First: {first}</button>
//       <button onClick={() => setSecond(second + 1)}>Second: {second}</button>
//     </>
//   );
// }
/////////////////////////////////////
//      Хук useQuery  Ключі запиту/////////////////

// import { useQuery } from '@tanstack/react-query';
// const fetchPerson = async (id: number) => {
//   const response = await axios.get(`https://swapi.info/api/people/${id}`);
//   return response.data;
// };

// export default function App() {
//   const [count, setCount] = useState(1);

//   const { data, error, isLoading, isError } = useQuery({
//     queryKey: ['person', count], // змінюємо ключ запиту залежно від count
//     queryFn: () => fetchPerson(count),
//   });

//   return (
//     <>
//       <button onClick={() => setCount(count + 1)}>Get next character</button>
//       {isLoading && <p>Loading...</p>}
//       {isError && <p>Error: {error?.message}</p>}
//       {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
//     </>
//   );
// }
//////////////////////Залежні запити  "enabled"//////////
////Завдяки enabled: characterId !== "" – запит буде виконуватись тільки тоді, коли в поле пошуку введено значення. Якщо characterId порожнє, запит не буде виконуватись.////

import { useQuery } from '@tanstack/react-query';

const fetchCharacter = async (id: string) => {
  const response = await axios.get(`https://swapi.info/api/people/${id}`);
  return response.data;
};

export default function App() {
  const [characterId, setCharacterId] = useState('');

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['character', characterId],
    queryFn: () => fetchCharacter(characterId),
    enabled: characterId !== '',
  });

  const handleSearch = (formData: FormData) => {
    const id = formData.get('id') as string;
    setCharacterId(id);
  };

  return (
    <>
      <form action={handleSearch}>
        <input type="text" name="id" placeholder="Enter character ID" />
        <button type="submit">Search</button>
      </form>
      {isLoading && <p>Loading data, please wait...</p>}
      {isError && <p>Whoops, something went wrong! {error?.message}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
      <OrderForm />
    </>
  );
}
