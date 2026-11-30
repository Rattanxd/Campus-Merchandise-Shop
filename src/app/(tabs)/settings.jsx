import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  const showAccount = () => {
    Alert.alert(
      'Account',
      'Manage your account information here.',
      [{ text: 'OK' }]
    );
  };

  const showPaymentMethods = () => {
    Alert.alert(
      'Payment Methods',
      'Choose your preferred payment method:',
      [
        {
          text: 'GCash',
          onPress: () => setPaymentMethod('GCash'),
        },
        {
          text: 'Cash on Delivery',
          onPress: () => setPaymentMethod('Cash on Delivery'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const showAbout = () => {
    Alert.alert(
      'About',
      'Campus Merchandise Shop\n\nVersion 1.0.0\n\nYour one-stop shop for campus merchandise.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <TouchableOpacity
        style={styles.row}
        onPress={showAccount}
        activeOpacity={0.7}
      >
        <Text style={styles.rowText}>Account</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.rowText}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#cccccc', true: '#81b0ff' }}
          thumbColor={notifications ? '#007AFF' : '#f4f3f4'}
        />
      </View>

      <TouchableOpacity
        style={styles.row}
        onPress={showPaymentMethods}
        activeOpacity={0.7}
      >
        <View>
          <Text style={styles.rowText}>Payment Methods</Text>
          <Text style={styles.subText}>{paymentMethod}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.row}
        onPress={showAbout}
        activeOpacity={0.7}
      >
        <Text style={styles.rowText}>About</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#000000',
  },

  row: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rowText: {
    fontSize: 16,
    color: '#111111',
  },

  arrow: {
    fontSize: 24,
    color: '#999999',
  },

  subText: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
});