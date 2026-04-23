import { StyleSheet, View} from 'react-native';
import { Colors } from '../constants/colors';

// The children prop allows to insert any content (entire different screens) into the same layout

export default function AppScreen({ children }: { children: React.ReactNode }) 
  {

  return (
    <View style={styles.screen}>
        {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    gap: 15,
    padding: 16,
    paddingTop: 60,
  },
});