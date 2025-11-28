import "./Task.css";

interface TaskProps {
    id: number;
    text: string;
    done: boolean;
    deleteTask: (id: number) => void;
    toggleDone: (id: number) => void;
}

const Task = ({ id, text, done, deleteTask, toggleDone }: TaskProps) => {
    return (
        <div className={`task ${done ? "done" : ""}`}>
            <div className="task-text">
                <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleDone(id)}
                />
                <span>{text}</span>
            </div>

            <button
                className="task-delete"
                onClick={() => deleteTask(id)}
            >
                🗑
            </button>
        </div>
    );
};

export default Task;
