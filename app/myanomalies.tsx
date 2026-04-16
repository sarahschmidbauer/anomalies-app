import { Text, View, StyleSheet } from 'react-native';
import ScreenHeader from '../components/screenheader';
import AppScreen from '../components/appscreen'

export default function MyAnomaliesRoute() {
  return (
    <AppScreen>
      <ScreenHeader
      line1= 'ASSIGNED TO YOU'
      line2= 'My Anomalies'
      line1Color='#3cad6d'
      />
    </AppScreen>
  );
}


const styles = StyleSheet.create({
  screenBlock: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    gap: 15,
    padding: 16,
    paddingTop: 60,
  }
  });