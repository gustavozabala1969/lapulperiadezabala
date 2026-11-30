import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/cartContext.jsx';
import { AuthContext, AuthProvider } from './context/authContext.jsx';

createRoot(document.getElementById('root')).render(

     <BrowserRouter>
          <AuthProvider>
               <CartProvider>
                    <App />
               </CartProvider>
          </AuthProvider>
     </BrowserRouter> 

);
