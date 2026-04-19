import { StyleSheet, Text, View, Image, Pressable} from 'react-native';
import { useState } from 'react';
import ScreenHeader from '../components/screenheader';
import InputField from '../components/inputfield';
import PrimaryButton from '../components/primarybutton'
import AppScreen from '../components/appscreen';
import * as ImagePicker from 'expo-image-picker';

export default function NewRoute() {
i
  const [imageUri, setImageUri] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  // function to open image gallery and set imageUri
  async function pickImage() { // async/await -> app does not freeze while waiting for user to pick an image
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

  return (
    <AppScreen>
     <ScreenHeader 
      line1='CREATE A REPORT'
      line2='New Anomaly'
      line1Color='#d59618'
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
    
    <Text style={styles.textBlock}> IMAGE </Text>
    <View style={styles.buttonGap}>
      // tab = function pickImage = open gallery
      <Pressable onPress={pickImage}> 
        // if image selected then show the image else show placeholderText
        {imageUri ? (
          <Image style={styles.imageBlock} source={{ uri: imageUri }} resizeMode='cover' />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>Tap to select image</Text>
          </View>
        )}
      </Pressable>

    <PrimaryButton 
    onPress={() => {}}
    title= 'Save Anomaly'
    color= '#e06b0b'
    />
    </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screenBlock: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    gap: 15,
    padding: 16,
    paddingTop: 60,
  },
  textBlock: {
    fontSize: 12,
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#e1d1d1'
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
    backgroundColor: '#2d2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#898181',
    fontSize: 14,
  },
});