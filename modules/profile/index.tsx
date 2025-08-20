import { View, Text } from 'react-native';
import React from 'react';
import { styles } from './styles';
import { useProfile } from './hooks/use-profile';
import { ScreenHeader } from '@/components/screen-header';
import { Button, Icon, Input, lightColors } from '@rneui/themed';
import { useBalanceProfile } from './hooks/use-balance-profile';
import { formatAmount } from '@/utils/format-amount';
import { Transactions } from './components/transactions';
import { useTransactions } from './hooks/use-transactions';
import { supabase } from '../auth/supabase';
import { router } from 'expo-router';

export const ProfileModule = () => {
    const { userProfile, isLoadingUserProfile } = useProfile();
    const {
        userBalanceProfile,
        showAddBalance,
        handleShowAddBalanceClick,
        isLoadingUserBalanceProfile,
        handleAddBalance,
        balanceInput,
        setBalanceInput,
    } = useBalanceProfile();

    const {
        walletTransactions,
        equityTransactions,
        isWalletTransactionsFetching,
        isEquityTransactionsFetching,
    } = useTransactions();

    const handleLogout = () => {
        supabase.auth.signOut();
        router.replace('/');
    };

    return (
        <>
            <ScreenHeader
                showLoading={
                    isLoadingUserProfile ||
                    isLoadingUserBalanceProfile ||
                    isWalletTransactionsFetching ||
                    isEquityTransactionsFetching
                }
                title={userProfile?.user_metadata?.full_name || 'User'}
                subtitle={'Profile'}
                rightComponent={
                    <Icon
                        color={lightColors.error}
                        name="logout"
                        type="material"
                        onPress={handleLogout}
                    />
                }
            />

            <View style={styles.container}>
                <View style={styles.balanceContainer}>
                    <View style={styles.balanceTextContainer}>
                        <Text style={styles.balanceText}>Balance</Text>
                        <Text style={styles.balanceAmount}>
                            ₹ {formatAmount(userBalanceProfile?.[0]?.balance || 0)}
                        </Text>
                    </View>
                    <Button title="Add Balance" type="solid" onPress={handleShowAddBalanceClick} />
                </View>
                {showAddBalance && (
                    <View style={styles.addBalanceContainer}>
                        <View style={styles.addBalanceTextContainer}>
                            <Text style={styles.addBalanceText}>Add Balance</Text>
                        </View>
                        <View style={styles.addBalanceInputContainer}>
                            <Input
                                keyboardType="numeric"
                                placeholder="Enter Amount"
                                value={balanceInput.toString()}
                                onChangeText={text => setBalanceInput(text)}
                            />
                            <Button title="Add Balance" type="solid" onPress={handleAddBalance} />
                        </View>
                    </View>
                )}
                <Transactions
                    walletTransactions={walletTransactions ?? []}
                    equityTransactions={equityTransactions ?? []}
                />
            </View>
        </>
    );
};
