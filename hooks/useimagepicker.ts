import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";


export function useImagePicker() {

    const [imageUri, setImageUri] = useState<string | null>(null)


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

    return {
        imageUri,
        setImageUri,
        openImageOptions,
    };
}