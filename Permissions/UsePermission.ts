import { useState, useEffect } from 'react';
import { Permission } from 'react-native-permissions';
import {
  checkPermission,
  requestPermission,
} from './Permission_Core';

type Status = 'granted' | 'denied' | 'blocked' | 'unavailable';

export const usePermission = (permission: Permission) => {
  const [status, setStatus] = useState<Status>('denied');
  const [loading, setLoading] = useState(true);

  const checkStatus = async () => {
    setLoading(true);
    const result = await checkPermission(permission);
    setStatus(result as Status);
    setLoading(false);
  };

  const request = async () => {
    const result = await requestPermission(permission);
    setStatus(result as Status);
    return result;
  };

  useEffect(() => {
    checkStatus();
  }, [permission]);

  return {
    status,
    loading,
    request,
    checkStatus,
  };
};