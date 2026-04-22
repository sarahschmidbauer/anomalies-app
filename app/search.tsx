import { StyleSheet, View, ScrollView } from 'react-native';
import AppScreen from '../components/appscreen';
import ScreenHeader from '../components/screenheader';
import DateRangePicker from '../components/daterangepicker';
import PrimaryButton from '../components/primarybutton';
import { useState } from 'react';
import CalendarPicker from '../components/calenderpicker';
import ApodItem from '../components/apoditem';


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

        <ScrollView contentContainerStyle={styles.listcontainer}>
        <ApodItem
            date= '2026-04-15'
            explanation= 'Nope, that is not an alien spaceship landing on the Moon! This is an image of the International Space Station (ISS) as it begins to transit in front of the Moon. The ISS is in low-Earth orbit (LEO) where it wizzes around the Earth every 90 minutes. Orbiting the Earth 16 times per day\t for 25 years, the ISS has photobombed many familiar celestial objects including Venus, Mars, Saturn, and the Sun. Thousands of experiments led by researchers from over one hundred countries have been conducted on the ISS. Growing protein crystals in low gravity was one of the first experiments onboard the ISS and continues to contribute to new medical treatments. ISS astronauts study plant growth, water recycling, human health, and more to support the Artemis missions which will take humans farther than they\u2019ve ever gone before. Next time you are out and about at night, try to  spot the ISS zooming across the sky!'
            title= 'The ISS Transits the Moon'
            url= 'https://apod.nasa.gov/apod/image/2604/iss_moon_transit_zoom.jpeg'
        />
        </ScrollView>
    </AppScreen>
  );
  
}


const styles = StyleSheet.create({
    container: {
        flexDirection:'row',
        gap: 160,
    },
    listcontainer: {
        gap: 20,
    },
});