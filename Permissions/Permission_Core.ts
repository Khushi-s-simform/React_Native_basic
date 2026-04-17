import {
    check,
    request,
    RESULTS,
    openSettings,
    Permission,
    PermissionStatus,
  } from 'react-native-permissions';
  
  export const normalizeStatus = (status: PermissionStatus) => {
    switch (status) {
      case RESULTS.GRANTED:
        return 'granted';
      case RESULTS.DENIED:
        return 'denied';
      case RESULTS.BLOCKED:
        return 'blocked';
      case RESULTS.UNAVAILABLE:
        return 'unavailable';
      case RESULTS.LIMITED:
        return 'granted'; // treat as granted
      default:
        return 'denied';
    }
  };
  
  export const checkPermission = async (permission: Permission) => {
    const result = await check(permission);
    return normalizeStatus(result);
  };
  export const requestPermission = async (permission: Permission) => {
    const result = await request(permission);
    return normalizeStatus(result);
  };
  
  export const openAppSettings = async () => {
    try {
      await openSettings();
    } catch (e) {
      console.log('Error opening settings');
    }
  };