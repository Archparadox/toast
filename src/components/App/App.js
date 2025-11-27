import React from 'react';

import ToastProvider from '../ContextProviders/ToastProvider';
import ToastPlayground from '../ToastPlayground';
import ToastShelf from '../ToastShelf';
import Footer from '../Footer';

function App() {
  return (
    <ToastProvider>
      <ToastPlayground />
      <ToastShelf />
      <Footer />
    </ToastProvider>
  );
}

export default App;
