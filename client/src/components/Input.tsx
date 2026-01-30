import { useState } from "react";
import type { List } from "../types/lists";

const Input = ({
  addTask,
  list,
}: {
  addTask: (value: string, listId: string) => void;
  list: List;
}) => {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setValue("");
        addTask(value, list.timestamp);
      }}
    >
      <input type="text" value={value} onChange={handleChange} />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default Input;
