import { Fragment, useState } from "react"; // You already imported this
import "./App.css";
import ListComponent from "./ListComponent";
import NewInput from "./input";

function App() {
  const [list, newList] = useState(["bobo", "zobo", "chocho", "vovo"]);
  const [liftValue, setLiftValue] = useState("");
  const theLifting = (childVar) => {
    // setLiftValue(childVar);
    // analyse the error
  };

  const append = (newItem) => {
    newList([...list, newItem]);
  };

  console.log(list);

  return (
    <>
      <h1>Yoga Poga</h1>
      <ListComponent collection={list} />
      <NewInput passes={theLifting} onClicked={append} />
    </>
  );
}

export default App;
