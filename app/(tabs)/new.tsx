import { StyleSheet, Text, View, Image, Pressable, Keyboard} from 'react-native';
import { useState } from 'react';
import ScreenHeader from '../../components/screenheader';
import InputField from '../../components/inputfield';
import PrimaryButton from '../../components/primarybutton'
import AppScreen from '../../components/appscreen';
import * as ImagePicker from 'expo-image-picker';
import { useAnomaly } from '../../context/AnomalyContext';
import { Colors } from '../../constants/colors';
import { Alert } from 'react-native';

export default function NewRoute() {

  const [imageUri, setImageUri] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const {addAnomaly} = useAnomaly()
  

  // function to open image gallery and set imageUri
  async function pickImage() { // async/await -> app does not freeze while waiting for user to pick an image
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Gallery permission denied");
      return;
    }
    
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
      allowsMultipleSelection: false,  // only one picture
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri) // save uri of the picture in state
      // assets[0] because library always returns an array
    }
  }

  // function to open camera and set imageUri
  async function openCamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission denied");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  // function to choose image from camera or gallery
  function openImageOptions() {
    Alert.alert(
      "Select Image",
      "Choose source",
      [
        { text: "Camera", onPress: openCamera },
        { text: "Gallery", onPress: pickImage },
        { text: "Cancel", style: "cancel" },
      ]
    );
  }


  // function to save anomaly to context and then clear screen
  function handleSave() {
    if (!name) return          
    if (!description) return    
    if (!imageUri) return       // do not save if image/description/image is empty
    addAnomaly({
      id: Date.now().toString(), // unique id from timestamp
      name,
      description,
      imageUri,
      date: new Date().toISOString(), // save current date and time as string
    });
    // clear form after saving
    setName('');
    setDescription('');
    setImageUri(null);
  }


  return (
    <Pressable onPress={Keyboard.dismiss} style={{ flex: 1 }}>
    <AppScreen>
     <ScreenHeader 
      line1='CREATE A REPORT'
      line2='New Anomaly'
      line1Color= {Colors.screenNew}
    />
    <InputField
    label= 'NAME'
    value= {name}
    onChangeText={setName}
    boxHeight={56}
    />
    <InputField
    label= 'DESCRIPTION'
    value= {description}
    onChangeText= {setDescription}
    boxHeight={120}
    multiline={true}
    />
    
    {/* tab = function pickImage = open gallery */}
    {/* if image selected then show the image else show placeholderText */}
    <Text style={styles.textBlock}> IMAGE </Text>
    <View style={styles.buttonGap}> 
      <Pressable onPress={openImageOptions}>

        {imageUri ? (
          <Image style={styles.imageBlock} source={{ uri: imageUri }} resizeMode='cover' />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>Add image (camera or gallery)</Text>
          </View>
        )}
      </Pressable>

    <PrimaryButton 
    onPress={handleSave}
    title= 'Save Anomaly'
    color= {Colors.screenNew}
    />

    </View>
    </AppScreen>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  textBlock: {
    fontSize: 12,
    fontWeight: '700',
    fontStyle: 'italic',
    color: Colors.textPrimary,
  },
  imageBlock: {
    borderRadius: 12,
    width: 360,
    height: 250,
  },
  buttonGap: {
    gap:23
  },
  imagePlaceholder: {
    borderRadius: 12,
    width: '100%',
    height: 250,
    backgroundColor: Colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
});