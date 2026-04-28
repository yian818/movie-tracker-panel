import { createContext, useContext, useCallback, ReactNode } from 'react';
import { notifications, NotificationProps, showNotification, hideNotification, updateNotification, cleanNotifications } from '@mantine/notifications';
import { IconCheck, IconX, IconAlertCircle, IconInfoCircle } from '@tabler/icons-react';

type NotificationType = 'success' | 'error' | 'warning' | 'info';

interface NotificationContextType {
  showSuccess: (message: string, title?: string) => void;
  showError: (message: string, title?: string) => void;
  showWarning: (message: string, title?: string) => void;
  showInfo: (message: string, title?: string) => void;
  show: (type: NotificationType, message: string, title?: string, options?: Partial<NotificationProps>) => void;
  hide: (id: string) => void;
  clear: () => void;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

const iconMap = {
  success: <IconCheck size={20} />,
  error: <IconX size={20} />,
  warning: <IconAlertCircle size={20} />,
  info: <IconInfoCircle size={20} />,
};

const colorMap = {
  success: 'green',
  error: 'red',
  warning: 'orange',
  info: 'blue',
};

const defaultTitleMap = {
  success: '操作成功',
  error: '操作失败',
  warning: '警告',
  info: '提示',
};

export function NotificationProvider({ children }: { children: ReactNode }) {
  const show = useCallback((
    type: NotificationType,
    message: string,
    title?: string,
    options?: Partial<NotificationProps>
  ) => {
    showNotification({
      message,
      title: title || defaultTitleMap[type],
      icon: iconMap[type],
      color: colorMap[type],
      autoClose: type === 'error' ? 8000 : 4000,
      withCloseButton: true,
      ...options,
    });
  }, []);

  const showSuccess = useCallback((message: string, title?: string) => {
    show('success', message, title);
  }, [show]);

  const showError = useCallback((message: string, title?: string) => {
    show('error', message, title);
  }, [show]);

  const showWarning = useCallback((message: string, title?: string) => {
    show('warning', message, title);
  }, [show]);

  const showInfo = useCallback((message: string, title?: string) => {
    show('info', message, title);
  }, [show]);

  const hide = useCallback((id: string) => {
    hideNotification(id);
  }, []);

  const clear = useCallback(() => {
    cleanNotifications();
  }, []);

  const value: NotificationContextType = {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    show,
    hide,
    clear,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
