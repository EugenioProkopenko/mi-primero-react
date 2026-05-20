import { useState } from 'react';

interface Item {
  title: string;
  description: string;
}

interface AcardionProps {
  items: Item[];
}

const Acordion = ({ items }: AcardionProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const handleClick = (newIndex: number) => {
    setActiveIndex(lala => (lala === newIndex ? null : newIndex));
  };

  return (
    <div>
      {items.map((el, i) => (
        <div key={el.title}>
          <button onClick={() => handleClick(i)}>{el.title}</button>
          {activeIndex === i && <p>{el.description}</p>}
          <br />
        </div>
      ))}
    </div>
  );
};
export default Acordion;
