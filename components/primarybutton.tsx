import { StyleSheet, Text, Pressable} from 'react-native';
import { Colors } from '../constants/colors';

type PrimaryButtonProps = {
  onPress: () => void
  title: string
  color: string
};


export default function PrimaryButton({
  onPress,
  title,
  color
}: PrimaryButtonProps) {
  return (
    // Changes button opacity when pressed 
    <Pressable 
      style={({ pressed }) => [
      styles.button, 
      { backgroundColor: color },
      pressed && { opacity: 0.7 }  
    ]} 
    onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    padding: 16
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});