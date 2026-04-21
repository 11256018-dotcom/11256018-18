import React from 'react';
import { AppRegistry } from 'react-native';
import App from './app';

const appName = 'ImagePickerApp';

if (typeof window !== 'undefined') {
  // Web 環境
  import('react-dom/client').then(({ createRoot }) => {
    const root = createRoot(document.getElementById('root'));
    root.render(<App />);
  });
} else {
  // Native 環境
  AppRegistry.registerComponent(appName, () => App);
}
