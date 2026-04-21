import DateTimePicker from '@react-native-community/datetimepicker';
import { StyleSheet, View } from 'react-native';

type CalendarPickerProps = {
  value: Date;
  onClose: () => void; // function to close the calender
  onSelect: (date: Date) => void; // function to save the selected date
};

export default function CalendarPicker({ value, onClose, onSelect }: CalendarPickerProps) {
  return (
    <View style={styles.calendarContainer}>
      <DateTimePicker
        value={value}
        mode='date' // only date, no time
        display='inline'
        onChange={(event, date) => {
          onClose();
          if (date) onSelect(date);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flexDirection:'row',
        gap: 160,
    },
    calendarContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        overflow: 'hidden',
  },
});