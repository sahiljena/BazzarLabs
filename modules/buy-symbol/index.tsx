import React from 'react';
import { Button, Input, Text } from '@rneui/themed';
import { ScrollView, View } from 'react-native';
import { formatAmount } from '@/utils/format-amount';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/screen-header';
import { router, useLocalSearchParams } from 'expo-router';
import { styles } from './styles';
import { useBuyEquity } from './hooks/use-buy-equity';

export const BuySymbolModule = () => {
    const insets = useSafeAreaInsets();

    const { symbol } = useLocalSearchParams();
    const {
        equityDetails,
        isEquityDetailsLoading,
        quantity,
        handleQuantityChangeFromInput,
        isPlaceOrderDisabled,
        expectedRemainingBalance,
        userBalance,
        expectedPrice,
        isBuyEquityPending,
        handleBuyEquity,
    } = useBuyEquity(symbol as string);

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <ScreenHeader
                showLoading={isEquityDetailsLoading || isBuyEquityPending}
                title="Buy Equity"
                subtitle={`${equityDetails?.info?.companyName} (${equityDetails?.info?.symbol})`}
            />
            <ScrollView style={styles.container}>
                <View style={styles.priceBuyContainer}>
                    {equityDetails?.priceInfo && (
                        <View style={styles.priceInfoContainer}>
                            <Text style={styles.priceInfoTitle}>Price Info</Text>
                            <Text style={styles.priceInfoValue}>
                                ₹{equityDetails?.priceInfo?.lastPrice}
                            </Text>
                        </View>
                    )}

                    <Input
                        value={quantity}
                        onChangeText={handleQuantityChangeFromInput}
                        containerStyle={{ marginTop: 20, flex: 0.4 }}
                        style={{ textAlign: 'right' }}
                        keyboardType="numeric"
                        placeholder="Quantity"
                        autoFocus
                    />
                </View>

                <View style={styles.priceSummaryContainer}>
                    <View style={styles.balanceContainer}>
                        <Text style={styles.balanceTitle}>Available Balance (INR)</Text>
                        <Text style={styles.balanceAmount}>₹ {formatAmount(userBalance)}</Text>
                    </View>
                    {expectedRemainingBalance >= 0 ? (
                        <View style={styles.balanceContainer}>
                            <Text style={styles.balanceTitle}>
                                Expected Remaining Balance (INR)
                            </Text>
                            <Text
                                style={[
                                    styles.balanceAmount,
                                    {
                                        color: expectedPrice > userBalance ? 'red' : 'black',
                                    },
                                ]}>
                                ₹ {formatAmount(Number(expectedRemainingBalance?.toFixed(2)))}
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.balanceContainer}>
                            <Text style={styles.balanceTitleToAdd}>
                                You need to add ₹
                                {formatAmount(Number((expectedPrice - userBalance).toFixed(2)))}
                            </Text>
                            <Button
                                title="Add Balance"
                                onPress={() => {
                                    router.push('/profile');
                                }}
                            />
                        </View>
                    )}
                </View>
            </ScrollView>
            <Button
                buttonStyle={{
                    marginBottom: insets.bottom,
                    marginHorizontal: 20,
                    bottom: 0,
                }}
                title="Place Order"
                disabled={isPlaceOrderDisabled}
                onPress={handleBuyEquity}
            />
        </View>
    );
};
