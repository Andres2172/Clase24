import { useState } from 'react';
import Saludo from './saludo'; 
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  return (
    <>
      <Saludo nombre="Fabian" />
      <Saludo nombre="Andrea" />
      <Saludo nombre="Juan" />
    </>
  );
}

export default App;