import { StyleSheet, View } from 'react-native';
import AppScreen from '../components/appscreen';
import ScreenHeader from '../components/screenheader';
import DateRangePicker from '../components/daterangepicker';
import PrimaryButton from '../components/primarybutton';
import { useState } from 'react';
import CalendarPicker from '../components/calenderpicker';

export default function SearchRoute() {
    const [fromDate, setFromDate] = useState(new Date()) // date from today 
    const [toDate, setToDate] = useState(new Date())
    const [showFromPicker, setShowFromPicker] = useState(false)
    const [showToPicker, setShowToPicker] = useState(false)
  return (
    <AppScreen>
        <ScreenHeader
            line1='EXPLORE RECORDS'
            line2='APOD Search'
            line1Color='#8035ac'
        />
        <View style={styles.container}>
        <DateRangePicker
            onPress={() => setShowFromPicker(true)}
            title='FROM'
            date= {fromDate.toLocaleDateString()}
        />
        <DateRangePicker
            onPress={() => setShowToPicker(true)}
            title='TO'
            date= {toDate.toLocaleDateString()}
        />
        </View>

        {/* if showFromPicker is true -> show from date picker else do nothing */}
        {showFromPicker ? (
        <CalendarPicker
            value={fromDate}  // currently selected date
            onClose={() => setShowFromPicker(false)} // calender close 
            onSelect={(date) => setFromDate(date)} // save picked date
        />
        ) : null}

        {/* if showToPicker is true -> show to date picker*/}
        {showToPicker ? (
        <CalendarPicker
            value={toDate}  
            onClose={() => setShowToPicker(false)}
            onSelect={(date) => setToDate(date)}
        />
        ) : null}

        <PrimaryButton
            onPress={() => {}}
            title='Search'
            color= '#8035ac'
        />
    </AppScreen>
  );
  
}


const styles = StyleSheet.create({
    container: {
        flexDirection:'row',
        gap: 160,
    }
});