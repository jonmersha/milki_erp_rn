import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  title: string;
  userName: string;
  onLogout: () => void;
}

const CustomHeader: React.FC<Props> = ({ title, userName, onLogout }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <View style={styles.rightContainer}>
      <Text style={styles.user}>{userName}</Text>
      <TouchableOpacity onPress={onLogout}>
        <Text style={styles.logout}>Logout</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: '#6200ee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  rightContainer: { flexDirection: 'row', alignItems: 'center' },
  user: { color: 'white', marginRight: 10 },
  logout: { color: 'white', fontWeight: 'bold' },
});

export default CustomHeader;
