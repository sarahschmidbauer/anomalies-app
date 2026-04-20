import { StyleSheet, Text, View, Image} from 'react-native';

type AnomalyListItemProps = {
  name: string,
  description: string,
  imageuri: string 
  date: string
};

export default function AnomalyListItem({
  name,
  description, 
  imageuri,
  date
}: AnomalyListItemProps) {
  return (
    <View style={styles.container}>
      <Image style={styles.imageBlock}
            source={{ uri: imageuri }}
            resizeMode='cover'
      />
      <View style={styles.textBlock}>
    <Text style={[styles.name]}>{name}</Text>
    <Text style={[styles.description]}>{description}</Text>
    <Text style={styles.date}> 
      {new Date(date).toLocaleString('en-US', { // change date form
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })}
    </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 240, 
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#726868'
  },
  imageBlock: {
    flex: 2,
    width: '100%',
  },
  textBlock: {
    flex: 1,
    gap:4,
    margin: 12,
  },
  name: {
    color: '#f9f7f7',
    fontSize: 20,
    fontWeight: '700',
  },
  description: {
    color: '#f9f7f7',
    fontSize: 15,
    fontStyle: 'italic',
  },
  date: {
    color: '#f9f7f7',
    fontSize: 15,
    fontStyle: 'italic',
  }
});