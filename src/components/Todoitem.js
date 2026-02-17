import React from 'react'

const Todoitem = ({todo }) => {
  return (
    <div className='todo-item'>
      <div className='text'>  
      <h2>{todo.titel}</h2>
      <p>{todo.description}</p>
      </div>
  
     <span>{todo.IsDone ? "Done" : "Not Done"}</span>

    </div>
  );
};

export default Todoitem

