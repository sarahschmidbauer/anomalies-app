import { StyleSheet, View } from 'react-native';
import AppScreen from '../components/appscreen';
import ScreenHeader from '../components/screenheader';
import DateRangePicker from '../components/daterangepicker';
import PrimaryButton from '../components/primarybutton';

export default function SearchRoute() {
  return (
    <AppScreen>
        <ScreenHeader
            line1='EXPLORE RECORDS'
            line2='APOD Search'
            line1Color='#8035ac'
        />
        <View style={styles.container}>

        <DateRangePicker
            onPress={() => {}}
            title='FROM'
            date='23 Mar 2026'
        />
        <DateRangePicker
            onPress={() => {}}
            title='TO'
            date='26 Aug 2026'
        />
        </View>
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