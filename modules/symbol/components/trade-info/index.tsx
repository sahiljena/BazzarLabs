import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EquityDetails, EquityTradeInfo } from 'stock-nse-india/build/interface';

interface Props {
    priceInfo?: EquityDetails['priceInfo'] | null;
    tradeInfo?: EquityTradeInfo['marketDeptOrderBook'];
}

export const TradeInfoCard: React.FC<Props> = ({ priceInfo, tradeInfo }) => {
    if (!priceInfo) return null;

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Trade Info</Text>
            <View style={styles.grid}>
                <InfoBox label="Open" value={priceInfo.open} />
                <InfoBox label="Prev. Close" value={priceInfo.previousClose} />
                <InfoBox label="Day High" value={priceInfo.intraDayHighLow?.max} />
                <InfoBox label="Day Low" value={priceInfo.intraDayHighLow?.min} />
                <InfoBox label="52W High" value={priceInfo.weekHighLow?.max} />
                <InfoBox label="52W Low" value={priceInfo.weekHighLow?.min} />
                <InfoBox label="Upper Circuit" value={Number(priceInfo?.upperCP)} />
                <InfoBox label="Lower Circuit" value={Number(priceInfo?.lowerCP)} />
                <InfoBox label="Volume" value={tradeInfo?.tradeInfo?.totalTradedVolume} />
            </View>
        </View>
    );
};

const InfoBox = ({ label, value }: { label: string; value?: number | null }) => (
    <View style={styles.infoBox}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
            {value !== undefined && value !== null ? `${value}` : '--'}
        </Text>
    </View>
);

const styles = StyleSheet.create({
    card: {
        margin: 16,
        padding: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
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
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    infoBox: {
        width: '48%',
        marginBottom: 16,
        backgroundColor: '#F9FAFB',
        padding: 10,
        borderRadius: 8,
    },
    label: {
        fontSize: 13,
        color: '#666',
        marginBottom: 4,
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111',
    },
});
