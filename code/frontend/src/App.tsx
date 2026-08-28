import { BrowserRouter } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AuthProvider } from './providers/AuthProvider';
import { AppRoutes } from './routes/AppRoutes';
import { Toaster } from 'sonner';
import { RouteScrollToTop } from './components/common/RouteScrollToTop';

function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <RouteScrollToTop />
        <AuthProvider>
          <AppRoutes />
          <Toaster richColors position="top-right" closeButton />
        </AuthProvider>
      </BrowserRouter>
    </QueryProvider>
  );
}

export default App;
