import Constants from 'expo-constants';

export function generateAPIUrl(path: string): string {
  // For development, use localhost with the Expo dev server
  if (__DEV__) {
    const host = Constants.expoConfig?.hostUri?.split(':')[0] || 'localhost';
    const port = Constants.expoConfig?.hostUri?.split(':')[1] || '8081';
    return `http://${host}:${port}${path}`;
  }
  
  // For production, you would use your deployed API URL
  // Replace with your actual production API URL
  return `https://your-api-domain.com${path}`;
}

