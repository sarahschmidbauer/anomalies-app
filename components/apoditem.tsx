import { StyleSheet, Text, View, Image} from 'react-native';
import { Colors } from '../constants/colors';

type ApodItemProps = {
  date: string;
  explanation: string;
  title: string;
  url: string
};

export default function ApodItem({
    date,
    explanation,
    title,
    url
}: ApodItemProps) {
  return (
    <View style={styles.container}>
      <Image style={styles.imageBlock}
            source={{ uri: url }}
            resizeMode='cover'
      />
      <View style={styles.textBlock}>
    <Text style={styles.date}>{date}</Text>
    <Text style={[styles.title]}>{title}</Text>
    <Text style={[styles.explanation]} 
        numberOfLines={3} 
        ellipsizeMode="tail">{explanation}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    height: 130, 
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.backgroundSecondary,
  },
  imageBlock: {
    flex: 1,
    width: '100%',
  },
  textBlock: {
    flex: 2,
    gap:4,
    margin: 6
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700'
  },
  explanation: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontStyle: 'italic'
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontStyle: 'italic',
  }
});