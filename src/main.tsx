import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import './styles/tokens.css';
import Top from './pages/Top';
import Field from './pages/Field';
import Search from './pages/Search';
import Record from './pages/Record';
import Leader from './pages/Leader';
import Manager from './pages/Manager';
import Import from './pages/Import';

const router = createBrowserRouter([
  { path: '/', element: <Top /> },
  { path: '/field', element: <Field /> },
  { path: '/search', element: <Search /> },
  { path: '/record', element: <Record /> },
  { path: '/leader', element: <Leader /> },
  { path: '/manager', element: <Manager /> },
  { path: '/import', element: <Import /> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
