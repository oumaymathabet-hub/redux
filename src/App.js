import React from 'react'
import "./App.css";
import Header from "./components/Header";
import Todolist from './components/Todolist';
import Todoitem from './components/Todoitem';
function App() {
  return (
    <div className='App'>
      <Header />
      <Todolist />
      <Todoitem />
    </div>
  );
};

export default App

