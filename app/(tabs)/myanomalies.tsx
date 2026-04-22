import { StyleSheet, ScrollView } from 'react-native';
import ScreenHeader from '../../components/screenheader';
import AppScreen from '../../components/appscreen'
import AnomalyListItem from '../../components/anomalylistitem';
import { useAnomaly } from '../../context/AnomalyContext';

export default function MyAnomaliesRoute() {
  const {anomalies} = useAnomaly();

  return (
    <AppScreen>
      <ScreenHeader
      line1= 'ASSIGNED TO YOU'
      line2= 'My Anomalies'
      line1Color='#3cad6d'
      />
    {/* map through anomalies list and render an AnomalyListItem for each anomaly */}
    <ScrollView contentContainerStyle={styles.listcontainer}>
      {anomalies.map(item => (
      <AnomalyListItem
      key = {item.id}
      name= {item.name}
      description= {item.description}
      imageuri = {item.imageUri}
      date = {item.date}
    />
      ))}
    </ScrollView>
    </AppScreen>
  );
}


const styles = StyleSheet.create({
    listcontainer: {
        gap: 20,
    },
  });