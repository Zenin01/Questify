import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { store } from './store';
import './styles/index.css';
import { useMocks as getMocksEnabled } from './utils/features';

// Start MSW only when explicitly enabled via REACT_APP_USE_MSW and feature flag
if (
  process.env.REACT_APP_USE_MSW === 'true' &&
  process.env.NODE_ENV === 'development' &&
  getMocksEnabled()
) {
  // eslint-disable-next-line global-require
  const { worker } = require('./mocks/browser');
  worker.start();
}

const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
