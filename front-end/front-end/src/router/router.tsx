import { createBrowserRouter } from 'react-router-dom';
import { ListPage } from '../modules/establishments/pages/ListPage';
import { LoginPage } from '../modules/auth/pages/LoginPage';

export const router = createBrowserRouter([
  { path: '/', element: <ListPage /> },
  { path: '/login', element: <LoginPage /> },
]);