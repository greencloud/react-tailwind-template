import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Products from '../pages/Products/Products';
import Contact from '../pages/Contact/Contact';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/products', element: <Products /> },
  { path: '/contact', element: <Contact /> },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
