import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

const { width } = Dimensions.get('window');

const CustomAlert = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "OK",
  cancelText = "Cancel",
  alertType = "info", // Default is now your theme color
  showCancelButton = true,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [visible, scaleAnim]);

  const getTypeStyles = () => {
    switch (alertType) {
      case 'success':
        return {
          iconName: 'check-circle-outline',
          iconColor: '#28a745', // Green
          headerColor: '#d4edda',
          borderColor: '#28a745',
        };
      case 'error':
        return {
          iconName: 'alert-circle-outline',
          iconColor: '#dc3545', // Red
          headerColor: '#f8d7da',
          borderColor: '#dc3545',
        };
      case 'warning':
        return {
          iconName: 'alert-outline',
          iconColor: '#ffc107', // Yellow/Orange
          headerColor: '#fff3cd',
          borderColor: '#ffc107',
        };

      case 'info':
      default:
        return {
          iconName: 'information-outline',
          iconColor: '#F37F21', 
          headerColor: '#FEF2E8', 
          borderColor: '#F37F21', 
        };
    }
  };

  const { iconName, iconColor, headerColor, borderColor } = getTypeStyles();

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.alertBox,
            {
              transform: [{ scale: scaleAnim }],
              borderColor: borderColor,
            },
          ]}
        >
          <View style={[styles.alertHeader, { backgroundColor: headerColor }]}>
            <Icon name={iconName} size={30} color={iconColor} style={styles.headerIcon} />
            <Text style={styles.alertTitle}>{title}</Text>
          </View>

          <View style={styles.alertBody}>
            <Text style={styles.alertMessage}>{message}</Text>
          </View>

          <View style={styles.buttonContainer}>
            {showCancelButton && (
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={onCancel}
              >
                <Text style={styles.cancelButtonText}>{cancelText}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.button, styles.confirmButton, { backgroundColor: iconColor }]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmButtonText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  alertBox: {
    width: width * 0.8,
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderWidth: 2,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerIcon: {
    marginRight: 10,
  },
  alertTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  alertBody: {
    padding: 20,
  },
  alertMessage: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#f9f9f9',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    minWidth: 90,
    alignItems: 'center',
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#e0e0e0',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 15,
  },
  confirmButton: {
    // background color is dynamic
  },
  confirmButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});

export default CustomAlert;