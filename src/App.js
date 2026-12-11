import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import Contents from './Contents'
import Projects from './Projects';

function App() {
  const [page,   setPage]   = useState('About');
  const [isBold1, setIsBold1] = useState(true);
  const [isBold2, setIsBold2] = useState(false);

  function goToAbout(){
    setPage('About');
    setIsBold1(true);
    setIsBold2(false);
  }

    function goToProjects(){
    setPage('Projects');
    setIsBold1(false);
    setIsBold2(true);
  }

  return (
    <div className="App">
      <div className="Top-bar">
        <div className="Top-bar-option">
          <div className="Top-bar-option">
            <button className="Link" style={{fontWeight: isBold1 ? 'bold' : 'normal'}} onClick={() => goToAbout()}>Home</button>
          </div>
          <div className="Top-bar-option">
            <button className="Link" style={{fontWeight: isBold2 ? 'bold' : 'normal'}} onClick={() => goToProjects()}>Projects</button>
          </div>
        </div>
      </div>
      <Contents page={page}></Contents>

    </div>
  );
}

export default App;
