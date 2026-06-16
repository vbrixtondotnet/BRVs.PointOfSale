import {Platform} from 'react-native';

const DEV_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

/** Use HTTP in dev — Android rejects the local HTTPS dev certificate (axios "Network Error"). */
export const API_BASE_URL = __DEV__
  ? `http://${DEV_HOST}:5223/api`
  : 'https://localhost:7202/api';
