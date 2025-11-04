import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import First from './component/first';
import Second from './component/second';
import Third from './component/third';
import Four from './component/four';
import Five from './component/five';
import Six from './component/six';
import Seven from './component/seven';
import Eight from './component/eight';
import Nine from './component/nine';
import Ten from './component/ten';
import Eleven from './component/eleven';
import Twelve from './component/twelve';
import New from './component/new';
function App() {
  return (
   <BrowserRouter>
  <Routes>
    <Route
   path="/"
    element={
    <>
 <First/>
 <Second/>
 <Third />
 <Four />
 <Five/>
 <Six />
 <Seven />
 <Eight />
 <Nine />
 <Ten />
 <Eleven />
 <Twelve />
 <New/>
    </>
    }
    />
  </Routes>
  </BrowserRouter>
  );
}

export default App;
