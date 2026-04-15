import { StyleSheet, Text, View, Image } from 'react-native';
import ScreenHeader from '../components/screenheader';

export default function IndexRoute() {
  return (
    <View style={styles.screenBlock}>
      <View>
        <Image style={styles.imageBlock}
          source={require('../photos/pexels-cottonbro-7169857.jpg')}
        />
      </View>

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
    </View>
  );
}

const styles = StyleSheet.create({
  screenBlock: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    gap: 20,
    padding: 16,
    paddingTop: 60,
  },
  imageBlock: {
    borderRadius: 12,
    width: 360,
    height: 250,
  },
  copyBlock: {
    marginLeft: 24,
    gap: 15,
  },
  textBlock: {
    color: '#605656',
    fontSize: 14,
    fontStyle: 'italic',
    maxWidth: 270,
  },
});