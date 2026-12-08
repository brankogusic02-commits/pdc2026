import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { restoreLanguage } from './i18n';
import { routes } from './routes';

restoreLanguage();
const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
