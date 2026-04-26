import { useState } from "react";

const NewInput = ({ passes, onClicked }) => {
  const [firstValue, changeValue] = useState("");
  const [appendedValue, setAppendedValue] = useState("");

  passes(firstValue);

  const Init = (
    <>
      <div>
        <input
          type="text"
          value={firstValue}
          onChange={(e) => {
            changeValue(e.target.value);
          }}
        />

        <button
          onClick={() => {
            setAppendedValue(firstValue);
            onClicked(appendedValue);
            // console.log(appendedValue);
          }}
        >
          +
        </button>
      </div>
    </>
  );
  // Init.value = "Drooping HoOping";

  return Init;
};

export default NewInput;
