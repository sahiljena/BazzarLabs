import React, { useState } from 'react';
import { supabase } from '../../auth/supabase';
import { useQuery } from '@tanstack/react-query';
import { queryClient } from '@/app/_layout';
import { alertPopupRef } from '@/components/alert-popup';
import { usePlayAudio } from '@/hooks/use-play-audio';

export const useBalanceProfile = () => {

    const [showAddBalance, setShowAddBalance] = useState(false);
    const [balanceInput, setBalanceInput] = useState('');

    const { playAudio } = usePlayAudio();


    const { data: userBalanceProfile, isFetching: isLoadingUserBalanceProfile } = useQuery({
        queryKey: ['userBalanceProfile'],
        queryFn: () => getUserBalanceProfile()
    });

    const getUserBalanceProfile = async () => {
        const { data } = await supabase.from('Profile').select('*');
        return data;
    };

    const handleShowAddBalanceClick = () => {
        setShowAddBalance(!showAddBalance);
    };

    const handleAddBalance = async () => {
        if (Number(balanceInput) <= 0) {

            alertPopupRef.current?.show({
                title: 'Amount must be greater than 0',
                message: '',
                withTimeout: true,
                timeout: 3000,
                type: 'error',
            });
            return;
        }
        const { data, error } = await supabase.rpc("add_balance", {
            amount: Number(balanceInput),
        });
        if (error) {
            alertPopupRef.current?.show({
                title: 'error',
                message: error.message,
                withTimeout: true,
                timeout: 3000,
            });
        } else {
            alertPopupRef.current?.show({
                title: 'Balance added successfully',
                message: '',
                withTimeout: true,
                timeout: 3000,
                type: 'success',
            });
            playAudio({audioPlayType: 'paymentSuccess'});
        }

        setShowAddBalance(false);
        setBalanceInput('');
        queryClient.invalidateQueries({ queryKey: ['userBalanceProfile'] });
        queryClient.invalidateQueries({ queryKey: ['wallet-transactions'] });
    
        return data;
    };

    return {
        userBalanceProfile,
        showAddBalance,
        handleShowAddBalanceClick,
        isLoadingUserBalanceProfile,
        handleAddBalance,
        balanceInput,
        setBalanceInput
    };
};
