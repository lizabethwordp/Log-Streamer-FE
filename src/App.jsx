import React from 'react';
import { LogViewer } from './components/LogViewer';
 

function App() {
  return (
    

    <div className="flex h-screen">

      <div className="flex-1 bg-white p-6 overflow-y-auto">
         <LogViewer />
      </div>
    </div>
  );
}



export default App;