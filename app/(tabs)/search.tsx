import { StyleSheet, View, ScrollView } from 'react-native';
import AppScreen from '../../components/appscreen';
import ScreenHeader from '../../components/screenheader';
import DateRangePicker from '../../components/daterangepicker';
import PrimaryButton from '../../components/primarybutton';
import { useState } from 'react';
import CalendarPicker from '../../components/calenderpicker';
import ApodItem from '../../components/apoditem';
import { fetchAPOD } from '../../services/apodService';
import type { ApodData } from '../../services/apodService';



export default function SearchRoute() {
    const [fromDate, setFromDate] = useState(new Date()) // date from today 
    const [toDate, setToDate] = useState(new Date())
    const [showFromPicker, setShowFromPicker] = useState(false)
    const [showToPicker, setShowToPicker] = useState(false)

    const [results, setResults] = useState<ApodData[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Loads APOD data for the selected date range from the NASA API
    async function searchAPOD() {
        // Set loading state and clear previous errors
        setLoading(true);
        setError(null);
        try {
            // Format dates as YYYY-MM-DD 
            const from = fromDate.toISOString().split('T')[0];
            const to = toDate.toISOString().split('T')[0];

            // Fetch APOD data from the NASA API (may throw network or HTTP errors)
            const data = await fetchAPOD(from, to);

            // Save the fetched data to state
            setResults(data);
        } catch (error) {
            // If an error occurs, save the error message to state
            if (error instanceof Error) {
                setError(error.message);
            }
        } finally {
            // Always stop loading, regardless of success or error
            setLoading(false);
        }
    }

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
            onPress={searchAPOD}
            title='Search'
            color= '#8035ac'
        />

        <ScrollView contentContainerStyle={styles.listcontainer}>
        {results.map(item => (
        <ApodItem
            key= {`${item.date}-${item.title}`}
            date= {item.date}
            explanation= {item.explanation}
            title= {item.title}
            url= {item.url}
        />
        ))}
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