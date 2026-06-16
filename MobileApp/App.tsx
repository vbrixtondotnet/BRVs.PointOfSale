import React from 'react';
import {StatusBar} from 'react-native';
import {PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {renderPaperIcon} from './src/components/PaperIcon';
import {InventoryDraftProvider} from './src/context/InventoryDraftContext';
import {AppNavigator} from './src/navigation/AppNavigator';
import {appTheme} from './src/theme/theme';
import {colors} from './src/theme/colors';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={appTheme} settings={{icon: renderPaperIcon}}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={colors.primary} />
        <InventoryDraftProvider>
          <AppNavigator />
        </InventoryDraftProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

export default App;
