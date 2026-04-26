import type string from "figlet/fonts/babyface-lame";
import { useState } from "react";

// interface Parameters {
//   collection: string[];
//   heading: string;oi0uuuuuu,
//   // onPick: (gap: string) => void;
// }

const ListComponent = ({ collection }: string[]) => {
  let [items, setItems] = useState(collection);
  let [activeIndex, setActiveIndex] = useState<number | null>(null);

  const removeItem = (poppingIndex: number) => {
    console.log(poppingIndex);
    setItems(items.filter((_, onIt) => onIt !== poppingIndex));
  };

  return (
    <>
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className="list-group-item listings"
            key={index}
            onClick={() => {
              removeItem(index);
            }}
          >
            {item}
          </li>
        ))}
      </ul>

      <p className="alert alert-warning"> Spinal Cord </p>
    </>
  );
};

export default ListComponent;
