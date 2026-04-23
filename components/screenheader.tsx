import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';

type ScreenHeaderProps = {
  line1: string;
  line2: string;
  line1Color: string;
};

export default function ScreenHeader({
  line1,
  line2,
  line1Color,
}: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.line1, { color: line1Color }]}>{line1}</Text>
      <Text style={[styles.line2, { color: Colors.textPrimary }]}>{line2}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  line1: {
    fontSize: 12,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  line2: {
    fontSize: 28,
    fontWeight: '500',
  },
});