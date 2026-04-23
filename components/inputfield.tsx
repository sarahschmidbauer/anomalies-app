import { StyleSheet, Text, View, TextInput} from 'react-native';
import { Colors } from '../constants/colors';
// value: the current text shown inside the input
// onChangeText: function that runs everytime the user types or edits their input


type InputFieldProps = {
  label: string,
  value: string,
  onChangeText: (newText: string) => void,
  boxHeight: number,
  multiline?: boolean,
};

export default function InputField({
  label,
  value,
  onChangeText,
  boxHeight,
  multiline = false,
}: InputFieldProps) {
  return (
    <View style={styles.container}>
    <Text style={[styles.base, styles.label]}>{label}</Text>
    
    <View
      style={[styles.box, { height: boxHeight },
        multiline ? styles.multilineBox : styles.singleLineBox,
      ]}
    >
    <TextInput 
    style={[styles.base, styles.inputField]} 
    value={value} 
    onChangeText={onChangeText}
    multiline={multiline}
    textAlignVertical={multiline ? 'top' : 'center'}/>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 5,
  },
  box: {
    backgroundColor: Colors.backgroundSecondary,
    width: 360,
    borderRadius: 12,
    padding: 10,
  },
  singleLineBox: {
    justifyContent: 'center',
  },
  multilineBox: {
    justifyContent: 'flex-start',
  },
  base: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  label: {
    fontStyle: 'italic'
  },
  inputField: {
    fontStyle: 'normal'
  },
});