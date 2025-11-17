import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Navigation from './navigation';
import { Asset } from 'expo-asset';
import * as Font from 'expo-font';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        // Preload images from the project's public/ folder. Copy these files to mobile/assets/ for bundling.
        // Images: copy your app images into `mobile/assets/images/`.
        const images: any[] = [
          // example: require('./assets/images/Logo.png'),
          // require('./assets/images/Logotipo.png'),
          // require('./assets/images/user.jpg'),
        ];
        const assets: Promise<any>[] = images.map((i) => Asset.fromModule(i).downloadAsync());

        // Fonts: copy your font files into `mobile/assets/fonts/` and update names below.
        const fontsToLoad: Record<string, any> = {
          // 'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
          // 'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
        };

        await Promise.all([Promise.all(assets), Font.loadAsync(fontsToLoad)]);
      } catch (e) {
        // ignore errors but log if desired
        // console.warn('Asset preload failed', e);
      } finally {
        setReady(true);
      }
    }

    load();
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return <Navigation />;
}
