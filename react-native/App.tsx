import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import CalendarScreen from './src/screens/CalendarScreen';
import {initFirebase, logScreenView} from './src/services/firebaseService';

const App: React.FC = () => {
  useEffect(() => {
    void initFirebase().then(() => logScreenView('Calendar'));
  }, []);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <CalendarScreen />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
