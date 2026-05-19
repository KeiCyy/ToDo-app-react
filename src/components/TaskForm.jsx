import { useState } from "react";

function TaskForm({ onAddTask }) {
    const [text, setText] = useState("");

    const handleSubmit = (element) => {
        element.preventDefault();

        if ( !text.trim() ) return;

        onAddTask(text);
        setText("");

    };

    return (

        <form onSubmit={handleSubmit}>
            <input
                type= "text"
                placeholder = "Escribe una tarea..."
                value = {text}
                onChange = {(element) => setText(element.target.value)}
                />
        </form>
    );

}

export default TaskForm;