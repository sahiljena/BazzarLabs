import React from 'react';
import { Button, Input, Text } from '@rneui/themed';
import { ScrollView, View } from 'react-native';
import { formatAmount } from '@/utils/format-amount';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/screen-header';
import { useLocalSearchParams } from 'expo-router';
import { useSellEquity } from './hooks/use-sell-equity';
import { styles } from './styles';

export const SellSymbolModule = () => {
    const insets = useSafeAreaInsets();

    const { symbol } = useLocalSearchParams();
    const {
        equityDetails,
        isEquityDetailsLoading,
        quantity,
        handleQuantityChangeFromInput,
        isPlaceOrderDisabled,
        availableQuantity,
        expectedPrice,
        isSellEquityPending,
        handleSellEquity,
    } = useSellEquity(symbol as string);

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <ScreenHeader
                showLoading={isEquityDetailsLoading || isSellEquityPending}
                title="Sell Equity"
                subtitle={`${equityDetails?.info?.companyName} (${equityDetails?.info?.symbol})`}
            />
            <ScrollView style={styles.container}>
                <View style={styles.priceSellContainer}>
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
                        <Text style={styles.balanceTitle}>Available Quantity</Text>
                        <Text style={styles.balanceAmount}>{availableQuantity} Shares</Text>
                    </View>

                    <View style={styles.balanceContainer}>
                        <Text style={styles.balanceTitle}>Expected Value (INR)</Text>
                        <Text style={styles.balanceAmount}>
                            ₹ {formatAmount(Number(expectedPrice?.toFixed(2)))}
                        </Text>
                    </View>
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
                onPress={handleSellEquity}
            />
        </View>
    );
};
