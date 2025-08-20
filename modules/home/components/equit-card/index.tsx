import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { StockData } from '../../hooks/use-home-page';
import { styles } from './styles';
import { router } from 'expo-router';
import { lightColors } from '@rneui/base';

export const EquityCard = ({
    symbol,
    series,
    lastPrice,
    previousClose,
    highPrice,
    lowPrice,
    percentChange,
}: StockData) => {
    const isNegative = percentChange < 0;
    const priceDiff = lastPrice - previousClose;
    const priceDiffFormatted = `${isNegative ? '' : '+'}${priceDiff.toFixed(2)}`;

    return (
        <TouchableOpacity
            onPress={() => router.push(`/(app)/symbol/${symbol}`)}
            style={[
                styles.container,
                {
                    padding: 12,
                    borderRadius: 10,
                    backgroundColor: lightColors.white,
                    marginRight: 12,
                    shadowColor: lightColors.grey0,
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 2,
                },
            ]}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: lightColors.primary }}>
                {symbol} <Text style={{ fontSize: 12, color: '#888' }}>({series})</Text>
            </Text>

            <View style={{ marginTop: 6 }}>
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: isNegative ? '#D32F2F' : '#388E3C',
                    }}>
                    ₹{lastPrice.toFixed(2)}
                </Text>
                <Text style={{ fontSize: 12, color: '#666' }}>
                    {priceDiffFormatted} ({percentChange?.toFixed(2)}%)
                </Text>
                <Text style={{ fontSize: 11, color: '#999' }}>
                    H: ₹{highPrice.toFixed(2)} L: ₹{lowPrice?.toFixed(2)}
                </Text>
            </View>
        </TouchableOpacity>
    );
};
