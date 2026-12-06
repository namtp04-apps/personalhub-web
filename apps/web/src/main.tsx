import ReactDOM from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { getRouter } from './router';
import { AppProviders } from './providers';

import './styles.css';
import { bootstrap } from './bootstrap';

export const routerTree = getRouter();

const rootElement = document.getElementById('app')!;

bootstrap();

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <AppProviders>
      <RouterProvider router={routerTree} />
    </AppProviders>,
  );
}
