import ReactDOM from 'react-dom/client';
import { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './app';
import "react-toastify/dist/ReactToastify.css";
import { StoreProvider } from './redux/Store';
import { ToastContainer } from 'react-toastify';
// ----------------------------------------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <HelmetProvider>
    <StoreProvider>
    <BrowserRouter>
        <Suspense>
          <App />
          <ToastContainer
            position="top-center"
            autoClose={2000}
            hideProgressBar={true}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
            toastStyle={{ borderRadius: "10px" }}
          />
        </Suspense>
    </BrowserRouter>
      </StoreProvider>
  </HelmetProvider>
);
