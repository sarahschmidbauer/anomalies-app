import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { useApod } from '../../context/ApodContext';
import { useAnomaly } from '../../context/AnomalyContext';
import PrimaryButton from '../../components/primarybutton';
import { Colors } from '../../constants/colors';

export default function ApodDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { apods } = useApod();
  const { addAnomaly } = useAnomaly();

  // example id: "2026-04-15"
  // use the date directly as unique key
  // if id is a string -> id = date else ' '
  const date = typeof id === 'string' ? id : '';
  // find the APOD item in context that matches the date
  const apod = apods.find(a => a.date === date);
  
  // get only the part before "\n\nText:" or "\nText:" or "\n\n\nText:" ...
  const copyright = apod?.copyright
  ?.split(/\n+Text:/)[0]  // \n+ means one or more \n
  .trim();


  // if no object found
  if (!apod) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Anomaly not found</Text>
      </View>
    );
  }

  // save apod to my anomalies
  function handleSave() {
    // no save if no apod found
    if (!apod) return;
    addAnomaly({
      id: Date.now().toString(),
      name: apod.title,
      description: apod.explanation,
      imageUri: apod.url,
      date: apod.date,
    });
    // after saving the anomaly, navigate back to the previous screen
    router.back();
  }

return (
    <View style={styles.container}>
      {/* header with date and close button */}
      <View style={styles.headerRow}>
        <Text style={styles.date}>{apod.date}</Text>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: apod.url }} style={styles.image} resizeMode="cover" />
        <Text style={styles.title}>{apod.title}</Text>
        {copyright ? (
          <Text style={styles.copyright}>© {copyright}</Text>
        ) : null}
        <Text style={styles.explanation}>{apod.explanation}</Text>
      </ScrollView>

      {/* save to my anomalies button */}
      <View style={styles.buttonContainer}>
        <PrimaryButton 
            onPress={handleSave}
            title='Save to My Anomalies'
            color= {Colors.screenSearch}>
        </PrimaryButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundPrimary,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 8,
    backgroundColor: Colors.backgroundPrimary,
  },
  date: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontStyle: 'italic',
  },
  closeButton: {
    padding: 8,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 20,
  },
  closeText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  copyright: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontStyle: 'italic',
  },
  explanation: {
    color: Colors.textPrimary,
    fontSize: 15,
    lineHeight: 22,
  },
  buttonContainer: {
    padding: 16,
    paddingBottom: 32,
    backgroundColor: Colors.backgroundPrimary,
  },
  errorText: {
    color: Colors.textPrimary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100
  },
});




