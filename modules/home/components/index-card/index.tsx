import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { MarketIndex } from '../../hooks/use-home-page';
import { styles } from './styles';
import { router } from 'expo-router';
import { lightColors } from '@rneui/base';

export const IndexCard = ({ indexName, last, percChange, previousClose }: MarketIndex) => {
    const isNegative = percChange < 0;
    return (
        <TouchableOpacity
            onPress={() => router.push(`/(app)/symbol/${indexName}`)}
            style={styles.container}>
            <Text style={{ fontWeight: '600', color: lightColors.primary }}>{indexName}</Text>

            <Text>
                <Text style={{ color: isNegative ? 'red' : 'green', fontSize: 12 }}>{last}</Text>
                <Text style={{ fontSize: 10 }}>
                    {' '}
                    {(previousClose - last)?.toFixed(2)} ({percChange}%)
                </Text>
            </Text>
        </TouchableOpacity>
    );
};
