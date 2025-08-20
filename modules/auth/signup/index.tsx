import { Alert, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import { Button, Input } from '@rneui/themed';
import { supabase } from '../supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, router } from 'expo-router';

export const SignUpModule = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const handleSignUp = async () => {
        if (password !== confirmPassword) {
            Alert.alert('Passwords do not match');
            return;
        }
        setIsLoading(true);
        const {
            data: { session },
            error,
        } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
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

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <View style={styles.loginContainer}>
                <Input
                    onChangeText={text => setFullName(text)}
                    value={fullName}
                    style={styles.textInputContainer}
                    placeholder="Enter Full Name"
                />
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
                <Input
                    secureTextEntry
                    onChangeText={text => setConfirmPassword(text)}
                    value={confirmPassword}
                    style={styles.textInputContainer}
                    placeholder="Enter Confirm Password"
                />
                <Button
                    onPress={handleSignUp}
                    title="Sign Up"
                    loading={isLoading}
                    buttonStyle={styles.buttonContainer}
                />
                <Link href="/sign-in" asChild>
                    <TouchableOpacity>
                        <Text style={styles.underlineButton}>Already have an account? Sign In</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </KeyboardAvoidingView>
    );
};
