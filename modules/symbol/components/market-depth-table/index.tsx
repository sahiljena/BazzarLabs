import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Depth {
    price: number;
    quantity: number;
}

interface Props {
    bid: Depth[];
    ask: Depth[];
}

export const MarketDepthTable: React.FC<Props> = ({ bid = [], ask = [] }) => {
    const maxRows = Math.max(bid.length, ask.length);

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Market Depth</Text>
            <View style={styles.headerRow}>
                <Text style={[styles.header, { color: 'green' }]}>Bid</Text>
                <Text style={styles.header}></Text>
                <Text style={[styles.header, { color: 'red' }]}>Ask</Text>
            </View>

            {[...Array(maxRows)].map((_, index) => {
                const bidItem = bid[index];
                const askItem = ask[index];
                return (
                    <View style={styles.row} key={index}>
                        <Text style={[styles.cell, { color: 'green' }]}>
                            {bidItem ? `₹${bidItem.price} (${bidItem.quantity})` : '-'}
                        </Text>
                        <Text style={styles.cell}>vs</Text>
                        <Text style={[styles.cell, { color: 'red' }]}>
                            {askItem ? `₹${askItem.price} (${askItem.quantity})` : '-'}
                        </Text>
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginTop: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#222',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    header: {
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
        textAlign: 'center',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 6,
    },
    cell: {
        flex: 1,
        fontSize: 14,
        textAlign: 'center',
    },
});
