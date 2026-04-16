import { StyleSheet, ScrollView } from 'react-native';
import ScreenHeader from '../components/screenheader';
import AppScreen from '../components/appscreen'
import AnomalyListItem from '../components/anomalylistitem';

export default function MyAnomaliesRoute() {
  return (
    <AppScreen>
      <ScreenHeader
      line1= 'ASSIGNED TO YOU'
      line2= 'My Anomalies'
      line1Color='#3cad6d'
      />
    <ScrollView contentContainerStyle={styles.listcontainer}>
      <AnomalyListItem
      name= 'Mission Section 31'
      description= 'A very complicated mission'
      imageuri = 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/GoldenGateBridge-001.jpg/1280px-GoldenGateBridge-001.jpg'
      date ='31.03.2026'
    />
    </ScrollView>
    </AppScreen>
  );
}


const styles = StyleSheet.create({
    listcontainer: {
        gap: 20,
    },
  });