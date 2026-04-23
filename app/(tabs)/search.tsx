import { StyleSheet, View, ScrollView, Pressable, Text } from 'react-native';
import AppScreen from '../../components/appscreen';
import ScreenHeader from '../../components/screenheader';
import DateRangePicker from '../../components/daterangepicker';
import PrimaryButton from '../../components/primarybutton';
import { useState } from 'react';
import CalendarPicker from '../../components/calenderpicker';
import ApodItem from '../../components/apoditem';
import { fetchAPOD } from '../../services/apodService';
import { useRouter } from 'expo-router';
import { useApod } from '../../context/ApodContext';
import { Colors } from '../../constants/colors';


export default function SearchRoute() {
    const [fromDate, setFromDate] = useState(new Date()) // Initialize with today's date
    const [toDate, setToDate] = useState(new Date())
    const [showFromPicker, setShowFromPicker] = useState(false)
    const [showToPicker, setShowToPicker] = useState(false)

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Router for dynamic navigating between screens
    const router = useRouter();
    // Access APOD data from global context
    const { apods, setApods } = useApod();

    // Loads APOD data for the selected date range from the NASA API
    async function searchAPOD() {
        // Set loading state and clear previous errors
        setLoading(true);
        setError(null);
        try {
            // Format dates to YYYY-MM-DD by removing time from ISO string
            const from = fromDate.toISOString().split('T')[0];
            const to = toDate.toISOString().split('T')[0];

            // Fetch APOD data from the NASA API (may throw network or HTTP errors)
            const data = await fetchAPOD(from, to);
            
            // Save the fetched data to context (global for all screens)
            setApods(data);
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
            line1Color= {Colors.screenSearch}
        />
        <View style={styles.container}>
        <DateRangePicker
            onPress={() => setShowFromPicker(true)}
            title='FROM'
            // shows todays date
            date= {fromDate.toLocaleDateString()}
        />
        <DateRangePicker
            onPress={() => setShowToPicker(true)}
            title='TO'
            // shows todays date
            date= {toDate.toLocaleDateString()}
        />
        </View>

        {/* if showFromPicker is true -> show from date picker else do nothing */}
        {showFromPicker ? (
        <CalendarPicker
            value={fromDate}  // The currently selected from-date
            onClose={() => setShowFromPicker(false)} // Close the calendar picker
            onSelect={(date) => setFromDate(date)} // Set the selected from-date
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
            color= {Colors.screenSearch}
        />

        {/* Display error message if present */}
        {error && (
        <Text style={styles.error}>{error}</Text>
        )}

        {/* show loading indicator while fetching */}
        {loading ? (
        <Text style={styles.loading}>Loading...</Text>
        ) : null}

        <ScrollView contentContainerStyle={styles.listcontainer}>

        <View style={styles.resultBox}>
        {/* show how many results */}
        <Text style={styles.result}>Results: {apods.length}</Text>
        </View>

        {/* loop through all APOD items and display them */}
        {apods.map((item) => (
            <Pressable
                // use the date as a unique key for each item
                key={item.date}
                // when the user taps an APOD item, open the detail screen for that date
                onPress={() => router.push(`/apod/${item.date}`)}
            >
                <ApodItem
                    date={item.date}
                    explanation={item.explanation}
                    title={item.title}
                    url={item.url}
                />
            </Pressable>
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
    error: {
        color: Colors.screenSearch,
        textAlign: 'center', 
        marginVertical: 10,
        fontWeight: 700
    },
    loading: {
        color: Colors.textPrimary,
        textAlign: 'center', 
    }, 
    resultBox: {
        alignSelf: 'flex-start',
        backgroundColor: Colors.backgroundSecondary,
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 10,
    },
    result: {
        color: Colors.textSecondary,
    }
});