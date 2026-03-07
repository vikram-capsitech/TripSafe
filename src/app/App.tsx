/**
 * App.tsx – Root component
 * Providers: Redux + Persist, NavigationContainer, i18n
 */
import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { StyleSheet } from 'react-native';

import { store, persistor } from '@store/index';
import { ErrorBoundary } from '@shared/utils/errorBoundary';
import RootNavigator from '@navigation/RootNavigator';
import '@localization/i18n'; // initialize i18n

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <GestureHandlerRootView style={styles.root}>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </GestureHandlerRootView>
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;
