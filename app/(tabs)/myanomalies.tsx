import { StyleSheet, ScrollView, Pressable, View, Text } from 'react-native';
import ScreenHeader from '../../components/screenheader';
import AppScreen from '../../components/appscreen'
import AnomalyListItem from '../../components/anomalylistitem';
import { useAnomaly } from '../../context/AnomalyContext';
import { Colors } from '../../constants/colors';
import { Alert } from 'react-native';

export default function MyAnomaliesRoute() {
  const {anomalies, removeAnomaly} = useAnomaly();

  // show a warning before deleting an anomaly from the list
  const confirmDelete = (id: string, name: string) => {
    Alert.alert(
      "Deleting anomaly", 
      `Are you sure you want to delete "${name}" ?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => removeAnomaly(id),
        },
      ]
    );
  };

  return (
    <AppScreen>
      <ScreenHeader
      line1= 'ASSIGNED TO YOU'
      line2= 'My Anomalies'
      line1Color= {Colors.screenMyAnomalies}
      />
    {/* map through anomalies list and render an AnomalyListItem for each anomaly */}
    <ScrollView contentContainerStyle={styles.listcontainer}>
      {anomalies.map(item => (
      <View key={item.id}>
        <AnomalyListItem
        key = {item.id}
        name= {item.name}
        description= {item.description}
        imageuri = {item.imageUri}
        date = {item.date}
      />
      <Pressable
        onPress={() => confirmDelete(item.id, item.name)}
        style={styles.removeButton}
        >
      <Text style={styles.text}>Remove Anomaly</Text>
      </Pressable>
    </View>
      ))}
    </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
    listcontainer: {
        gap: 20,
    },
    text: {
      color: Colors.textPrimary,
    },
    removeButton: {
      alignSelf: 'flex-end',
      backgroundColor: Colors.screenMyAnomalies,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      marginTop: 6,   
    }
  });