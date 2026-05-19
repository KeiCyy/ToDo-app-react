import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';

function App() {

  const [ tasks,setTasks ] = useState( () => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  } );

  const [ filter, setFilter ] = useState( "all" );

  //function to add tasks
  const addTask = ( text ) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  //mark task as completed
  const toggleTask = ( id ) =>{
    const updatedTasks = tasks.map(( task ) => {
      if ( task.id === id ) {
        return {
          ...task,
          completed: !task.completed,
        };
      }
      return task;
    });

    setTasks(updatedTasks);
  };


  //delete task
  const deleteTask = ( id ) => {
    const filteredTasks = tasks.filter(( task ) => task.id !== id );
    setTasks( filteredTasks );
  };

  //get filter state of tasks
  const filteredTasks = tasks.filter( (task) => {
    if ( filter === "active" ) return !task.completed;
    if ( filter === "completed" ) return task.completed;
    return true;

  } );

  //save tasks when they change
  useEffect( () => {
    localStorage.setItem( "tasks", JSON.stringify(tasks) );
  }, [tasks] );
  //execute this code everytime tasks changes


  return (
    <div>
      <h1>To-Do App</h1>
      <TaskForm onAddTask = { addTask } />

      <FilterButtons filter = {filter} setFilter={ setFilter }/>

      <TaskList 
        tasks = { filteredTasks } 
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}

export default App;
