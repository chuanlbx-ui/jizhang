import React from 'react';
import { AppProvider } from './context/AppContext';
import MainApp from './MainApp';

const App = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;