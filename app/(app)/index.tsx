import { BottomNavBar } from '@/components/bottom-nav-bar';
import { supabase } from '@/modules/auth/supabase';
import { HomeModule } from '@/modules/home';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '@supabase/supabase-js';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';

export default function Index() {
    const [session, setSession] = useState<Session | null>(null);

    const checkTokenAndLogout = async () => {
        const isTokenPresent = await AsyncStorage.getItem('sb-stkdutuhbheiyvqhikya-auth-token');
        if (!isTokenPresent) {
            supabase.auth.signOut();
            AsyncStorage.clear();
            router.replace('/sign-in');
            return;
        }
    };

    useEffect(() => {
        checkTokenAndLogout();
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        supabase.auth.onAuthStateChange((_event, session) => {
            if (_event === 'SIGNED_OUT') {
                AsyncStorage.clear();
                router.replace('/sign-in');
            } else {
                setSession(session);
            }
        });
    }, []);

    if (!session?.access_token) return <ActivityIndicator />;

    return (
        <>
            <HomeModule />
            <BottomNavBar />
        </>
    );
}
