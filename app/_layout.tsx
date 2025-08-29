import { Slot, useRouter } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import CustomHeader from '../components/Header';
import { AuthContext, AuthProvider } from '../context/AuthContext';

function RootLayoutContent() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();
  const [ready, setReady] = useState(false); // track when layout is ready

  // Always render Slot immediately
  useEffect(() => {
    if (user === null) {
      // Delay navigation until after mount
      setTimeout(() => router.replace('/screens/LoginScreen'), 0);
    } else {
      setReady(true);
    }
  }, [user, router]);

  return (
    <View style={{ flex: 1 }}>
      
      {user && <CustomHeader title="My App" userName={user.username} onLogout={logout} />}
      <Slot /> 
      {!ready && <ActivityIndicator style={{ position: 'absolute', top: '50%', left: '50%' }} />}
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutContent />
    </AuthProvider>
  );
}
