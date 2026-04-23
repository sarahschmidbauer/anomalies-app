import { StyleSheet, Text, View, Image } from 'react-native';
import ScreenHeader from '../../components/screenheader';
import AppScreen from '../../components/appscreen'
import { Colors } from '../../constants/colors';

export default function IndexRoute() {
  return (
    <AppScreen>
        <Image style={styles.imageBlock}
          source={require('../../photos/pexels-cottonbro-7169857.jpg')}
        />

      <View style={styles.copyBlock}>
        <ScreenHeader
          line1="NASA ANOMALY MONITOR"
          line2="HOME"
          line1Color="#357b9c"
        />
        <Text style={styles.textBlock}>
          Review the mission status, recent activity,
          and the most important anomaly alerts in
          one place.
        </Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  imageBlock: {
    borderRadius: 12,
    width: 360,
    height: 250,
  },
  copyBlock: {
    marginLeft: 24, // Adds spacing on the left side
    gap: 13,
  },
  textBlock: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontStyle: 'italic',
    maxWidth: 270,
  },
});