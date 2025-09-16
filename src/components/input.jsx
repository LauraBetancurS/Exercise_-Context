import { useContext, useState } from "react";
import { UserContext } from "../Contexts/UserContext";

function Input() {
  const { setName } = useContext(UserContext);
  const [value, setValue] = useState("");

  const handleUpdate = () => {
    setName(value);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleUpdate();
  };

  return (
    <div>
      <input
        placeholder="Enter your name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default Input;
