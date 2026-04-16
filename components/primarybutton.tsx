import { StyleSheet, Text, Pressable} from 'react-native';

type PrimaryButtonProps = {
  onPress: () => void
  title: string
};


export default function PrimaryButton({
  onPress,
  title
}: PrimaryButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  button: {
    backgroundColor: '#f95b06',
    borderRadius: 12,
    padding: 16
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});