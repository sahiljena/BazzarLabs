import {
    Alert,
    FlatList,
    Image,
    KeyboardAvoidingView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import { Button, Input } from '@rneui/themed';
import { supabase } from '../supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, router } from 'expo-router';

export const SignInModule = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignIn = async () => {
        setIsLoading(true);
        const {
            data: { session },
            error,
        } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) Alert.alert(error.message);
        else {
            if (!session) Alert.alert('Please check your inbox for email verification!');
            else {
                AsyncStorage.setItem('token', session.access_token);
                router.replace('/');
            }
        }
        setIsLoading(false);
    };

    const data = [1, 2, 3, 4, 5, 6];

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <View style={styles.container}>
                <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
                <View style={styles.loginContainer}>
                    <Input
                        onChangeText={text => setEmail(text)}
                        value={email}
                        style={styles.textInputContainer}
                        placeholder="Enter Email"
                    />
                    <Input
                        secureTextEntry
                        onChangeText={text => setPassword(text)}
                        value={password}
                        style={styles.textInputContainer}
                        placeholder="Enter Password"
                    />
                    <Button
                        onPress={handleSignIn}
                        title="Sign In"
                        loading={isLoading}
                        buttonStyle={styles.buttonContainer}
                    />
                    <Link href="/sign-up" asChild>
                        <TouchableOpacity>
                            <Text style={styles.underlineButton}>New User? Sign Up</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};
