import React from 'react'
import { useSelector } from 'react-redux'
import Todoitem from './Todoitem';

const Todolist = () => {
    const todo = useSelector((state) => state.todo.Todolist)
    console.log(todo);
  return (
    <div className='todo-list'>
      {todo.map((todo) => (
  <Todoitem todo={todo} />
))}

    </div>
  );
};

export default Todolist

