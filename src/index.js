import ReactDOM from 'react-dom/client';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AllCart from './Cart/AllCart';
import { AllData } from './Data/AllData';





const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "cart",
    element: <AllCart />
  },


]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AllData>
    <RouterProvider router={router} />

  </AllData>
  // ده عشان اخلي الصفحات كلها مشتاف فيها ال api 

);


