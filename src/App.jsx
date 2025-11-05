import React, { useState } from 'react';
import Card from './component/Card';
import Secard from './component/Secard';

function App() {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="flex pl-[200px] items-center w-full h-screen bg-[url(https://cdn.pixabay.com/photo/2023/06/27/04/05/spiderman-8091331_1280.jpg)] bg-cover bg-center">
      <div className="relative w-[400px] h-[500px]" utyle={{ perspective: '1000px' }}>
        <div
          className="absolute w-full h-full transition-all duration-700 transform-gpu"
          style={{
            transformStyle: 'preserve-3d',
            transform: toggle ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          <div
            className="absolute w-full h-full"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <Card setToggle={setToggle} />
          </div>
          <div
            className="absolute w-full h-full"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <Secard setToggle={setToggle} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;