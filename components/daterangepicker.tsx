import { StyleSheet, Text, Pressable, View} from 'react-native';
import { Colors } from '../constants/colors';

type DateRangePickerProps = {
  onPress: () => void
  title: string
  date: string
};


export default function DateRangePicker({
  onPress,
  title,
  date
}: DateRangePickerProps) {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>{title}</Text>
        <Pressable style={styles.box} onPress={onPress}>
            <Text style={styles.text}>{date}</Text>
        </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
        gap: 6,
    },
    box: {
      backgroundColor: Colors.backgroundSecondary,
      width: 100,
      height: 30,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center'
    },
    text: {
        color: Colors.textSecondary,
        fontSize: 12,
        fontWeight: '700'
    },
});