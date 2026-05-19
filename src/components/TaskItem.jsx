

function TaskItem ({task, onToggleTask, onDeleteTask}){
    return (
        <li>
            <span
                onClick={ () => onToggleTask(task.id) }
                style = {{
                    textDecoration: task.completed ? "line-through" : "none",
                    cursor: "pointer",
                }}
            >
                {task.text}
            </span>

            <button onClick={() => onDeleteTask(task.id) }>Eliminar</button>

        </li>
    );
}

export default TaskItem;