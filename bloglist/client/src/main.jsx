import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import { NotificationProvider } from './components/NotificationContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserProvider } from './components/UserContext';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
    <NotificationProvider>
        <UserProvider>
        <QueryClientProvider client={queryClient}>
  <Router>
    <App />
            </Router>
            </QueryClientProvider>
        </UserProvider>
  </NotificationProvider>
);
