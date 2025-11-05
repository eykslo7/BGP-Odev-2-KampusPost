import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import CustomInput from './CustomInput'; 

const LoginScreen = () => {
 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  
  const handleLogin = () => {
    
    console.log('E-posta:', email); 
    console.log('Şifre:', password);
  };

  return (
    <View style={styles.container}>
      {}
      <Text style={styles.title}>Giriş Yap</Text>

      {}
      <CustomInput
        placeholder="E-posta"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {}
      <CustomInput
        placeholder="Şifre"
        secureTextEntry={true} 
        value={password}
        onChangeText={setPassword}
      />

      {}
      <Button 
        title="Giriş Yap" 
        onPress={handleLogin} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20, 
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 40,
    },
});

export default LoginScreen;