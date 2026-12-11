import { Alert } from '@mui/material';
import { useNotification } from './NotificationContext';

const Notification = () => {
    const { notification } = useNotification();
  const { message, isError } = notification;

  if (!message) {
    return null;
  }

  return (
    <Alert severity={isError ? 'error' : 'success'} sx={{ my: 2 }}>
      {message}
    </Alert>
  );
};

export default Notification;
