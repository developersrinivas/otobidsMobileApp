import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Dropdown } from 'react-native-element-dropdown';

const InputComponent = ({
  label,
  type = 'text',
  value,
  placeholder,
  onChangeText,
  search = true,
  data = [],
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const renderInput = () => {
    switch (type) {
      case 'search':
      case 'text':
        return (
          <View style={[styles.inputWrapper, isFocused && styles.inputFocused]}>
            <TextInput
              style={styles.textInput}
              placeholder={placeholder}
              value={value}
              onChangeText={onChangeText}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholderTextColor="#999"
              {...rest}
            />
            <Icon name="magnify" size={24} color="#555" />
          </View>
        );
      case 'dropdown':
        return (
          <Dropdown
            style={[styles.inputWrapper, isFocused && styles.inputFocused, { paddingVertical: 0 }]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            data={data}
            maxHeight={200}
            labelField="label"
            valueField="value"
            placeholder={!isFocused ? placeholder : '...'}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={item => {
              onChangeText(item.value);
              setIsFocused(false);
            }}
            renderRightIcon={() => (
              <View style={styles.dropdownIconWrapper}>
                <Icon name="chevron-down" size={20} color="#fff" />
              </View>
            )}
          />
        );
      case 'display':
        return (
          <View style={[styles.displayWrapper, isFocused && styles.displayFocused]}>
            <TextInput
              style={styles.displayTextInput}
              placeholder={placeholder}
              value={value}
              onChangeText={onChangeText}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholderTextColor="#999"
              editable={true}
              
              {...rest}
            />
            {search && <Icon name="magnify" size={24} color="#555" />}
            
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      {renderInput()}
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#000000',
    paddingHorizontal: 12,
  },
  inputFocused: {
    borderColor: '#007BFF',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: '100%',
  },
  displayWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderBottomWidth: 1.5,
    borderBottomColor: '#000000',
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  displayFocused: {
    borderBottomColor: '#007BFF',
  },
  displayTextInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: '100%',
    backgroundColor: 'transparent',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4,
  },
  column: {
    flex: 1,
    marginHorizontal: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confirmButton: {
    backgroundColor: '#0052cc',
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
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InputComponent;