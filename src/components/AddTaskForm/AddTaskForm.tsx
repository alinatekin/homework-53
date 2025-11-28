import { useState } from "react";
import "./AddTaskForm.css";

interface AddTaskFormProps {
    onAddTask: (text: string) => void;
}

const AddTaskForm = ({ onAddTask }: AddTaskFormProps) => {
    const [text, setText] = useState("");

    const handleAdd = () => {
        if (text.trim() === "") return;
        onAddTask(text);
        setText("");
    };

    return (
        <div style={{ marginBottom: "20px" }}>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add new task"
            />
            <button onClick={handleAdd}>Add</button>
        </div>
    );
};

export default AddTaskForm;
