import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { LanguageProvider } from './i18n';
import { routes } from './routes';

const router = createBrowserRouter(routes);

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}
