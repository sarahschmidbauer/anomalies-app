import { StyleSheet, Text, View, Image} from 'react-native';
import { Colors } from '../constants/colors';

type AnomalyListItemProps = {
  name: string;
  description: string;
  imageuri: string;
  date: string;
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
        <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
          {name}
        </Text>
        <Text style={styles.description} numberOfLines={2} ellipsizeMode="tail">
          {description}
        </Text>
        <Text style={styles.date}> 
          {new Date(date).toLocaleString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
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
    height: 250, 
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.backgroundSecondary,
  },
  imageBlock: {
    flex: 3,
    width: '100%',
  },
  textBlock: {
    flex: 2,
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  name: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontStyle: 'italic',
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 11,
  }
});



