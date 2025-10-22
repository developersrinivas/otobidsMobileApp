import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { launchCamera } from 'react-native-image-picker';
import Header from '../components/Header';
import { colors } from '../constants/Colors';

const PhotoUploadSection = ({
  title,
  imageUri,
  onTakePhoto,
  sampleImageUri,
  onPreview,
}) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.photoBoxContainer}>
      <View style={styles.photoBox}>
        <Text style={styles.boxLabel}>Sample Photo</Text>
        <TouchableOpacity
          style={styles.imagePlaceholder}
          onPress={() => onPreview(sampleImageUri)}
        >
          <Image
            source={{ uri: sampleImageUri }}
            style={styles.capturedImage}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.photoBox}>
        <Text style={styles.boxLabel}>Take Photo</Text>
        <TouchableOpacity
          style={styles.cameraPlaceholder}
          onPress={imageUri ? () => onPreview(imageUri) : onTakePhoto}
        >
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.capturedImage} />
          ) : (
            <Icon name="photo-camera" size={50} color="#8e44ad" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const VehicleCheckScreen = () => {
  // ✅ All Hooks are called at the top level, in the same order on every render.
  const [isCarAvailable, setIsCarAvailable] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [documentPhoto, setDocumentPhoto] = useState(null);
  const [previewImageUri, setPreviewImageUri] = useState(null);
  const navigation = useNavigation();

  // --- Sample Image URLs ---
  const selfieSampleUrl = 'https://i.imgur.com/VbB2a2s.jpeg';
  const documentSampleUrl = 'https://i.imgur.com/2a36Tz5.jpeg';

  // --- Handler Functions (all logic comes after hooks) ---
  const handleBottomButtonPress = () => {
    if (isCarAvailable) {
      console.log('Next button pressed.');
      navigation.navigate('AddCar');
    } else {
      navigation.goBack();
    }
  };

  const handleTakePhoto = async photoType => {
    const options = { mediaType: 'photo', quality: 0.8, saveToPhotos: true };
    try {
      const result = await launchCamera(options);
      if (result.assets && result.assets.length > 0) {
        const source = result.assets[0].uri;
        if (photoType === 'selfie') setSelfie(source);
        else setDocumentPhoto(source);
      }
    } catch (error) {
      console.error('Failed to launch camera:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header  />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.questionText}>Is Car Available ?</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.button,
              isCarAvailable ? styles.activeButton : styles.inactiveButton,
            ]}
            onPress={() => setIsCarAvailable(true)}
          >
            <Text
              style={
                isCarAvailable
                  ? styles.activeButtonText
                  : styles.inactiveButtonText
              }
            >
              Yes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.button,
              !isCarAvailable ? styles.activeButton : styles.inactiveButton,
            ]}
            onPress={() => setIsCarAvailable(false)}
          >
            <Text
              style={
                !isCarAvailable
                  ? styles.activeButtonText
                  : styles.inactiveButtonText
              }
            >
              NO
            </Text>
          </TouchableOpacity>
        </View>

        {isCarAvailable ? (
          <PhotoUploadSection
            title="Take Selfie with Car"
            imageUri={selfie}
            onTakePhoto={() => handleTakePhoto('selfie')}
            sampleImageUri={selfieSampleUrl}
            onPreview={setPreviewImageUri}
          />
        ) : (
          <PhotoUploadSection
            title="Upload Photo of Register / Document"
            imageUri={documentPhoto}
            onTakePhoto={() => handleTakePhoto('document')}
            sampleImageUri={documentSampleUrl}
            onPreview={setPreviewImageUri}
          />
        )}
      </ScrollView>

      {isCarAvailable ? (
        <TouchableOpacity
          style={styles.nextArrowButton}
          onPress={handleBottomButtonPress}
        >
          <Icon name="arrow-forward" size={30} color="#fff" />
        </TouchableOpacity>
      ) : (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.confirmButtonText}>COMPLETE</Text>
            <Icon name="check-circle" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      <Modal
        visible={!!previewImageUri}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setPreviewImageUri(null)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setPreviewImageUri(null)}
          >
            <Icon name="close" size={30} color="#fff" />
          </TouchableOpacity>
          <Image
            source={{ uri: previewImageUri }}
            style={styles.previewImage}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: 20, paddingBottom: 100 },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  buttonContainer: { flexDirection: 'row', marginBottom: 30 },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 6,
    borderWidth: 1,
    marginRight: 10,
  },
  activeButton: { backgroundColor: '#2ecc71', borderColor: '#2ecc71' },
  inactiveButton: { backgroundColor: 'transparent', borderColor: '#bdc3c7' },
  activeButtonText: { color: '#fff', fontWeight: 'bold' },
  inactiveButtonText: { color: '#555' },
  sectionContainer: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  photoBoxContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  photoBox: { alignItems: 'center', width: '48%' },
  boxLabel: { color: '#7f8c8d', marginBottom: 10 },
  imagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 8,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cameraPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#8e44ad',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  capturedImage: { width: '100%', height: '100%', borderRadius: 6 },
  nextArrowButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    // elevation: 8,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.3,
    // shadowRadius: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImage: {
    width: '90%',
    height: '80%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 10,
  },
   footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    // padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confirmButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
    letterSpacing: 0.5,
  },
  // Dropdown specific styles
  placeholderStyle: {
    fontSize: 16,
    color: '#999',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#333',
  },
  itemTextStyle: {
    fontSize: 16,
    color: '#333',
  },
  dropdownIconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});


export default VehicleCheckScreen;
