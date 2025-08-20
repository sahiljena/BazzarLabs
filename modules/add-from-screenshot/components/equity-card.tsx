import { PortfolioData } from '@/modules/portfolio/hooks/use-get-portfolio';
import { Input, lightColors, Text } from '@rneui/themed';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

interface EquityCardProps extends PortfolioData {
    loading: boolean;
}

export const EquityCard = ({
    symbol,
    companyName,
    numberOfShares,
    totalInvested,
    currentInvestment,
    avgValue,
    loading,
}: EquityCardProps) => {
    const [customNumberOfShares, setCustomNumberOfShares] = useState('');
    const [customAvgValue, setCustomAvgValue] = useState('');
    const [customTotalInvested, setCustomTotalInvested] = useState('');
    const [customCurrentInvestment, setCustomCurrentInvestment] = useState('');

    useEffect(() => {
        setCustomNumberOfShares(numberOfShares?.toString() || '');
        setCustomAvgValue(avgValue?.toFixed(2) || '');
        setCustomTotalInvested(totalInvested?.toFixed(2) || '');
        setCustomCurrentInvestment(currentInvestment?.toFixed(2) || '');
    }, [numberOfShares, avgValue, totalInvested, currentInvestment]);

    const renderField = (label: string, value: string, setValue: (val: string) => void) => (
        <View style={{ width: '48%', marginBottom: 12 }}>
            <Text style={{ fontSize: 14, color: '#555', marginBottom: 4 }}>{label}</Text>
            <Input
                value={value}
                onChangeText={setValue}
                keyboardType="numeric"
                inputContainerStyle={{
                    borderBottomWidth: 0,
                    backgroundColor: '#f1f1f1',
                    borderRadius: 10,
                    paddingHorizontal: 10,
                }}
                inputStyle={{ fontSize: 14 }}
            />
        </View>
    );

    return (
        <View
            style={{
                padding: 16,
                borderRadius: 16,
                backgroundColor: lightColors.white,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.2,
                shadowRadius: 6,
                elevation: 4,
                marginBottom: 16,
                marginHorizontal: 10,
                marginTop: 10,
            }}>
            <View
                style={{ marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: lightColors.primary }}>
                    {companyName || symbol}
                </Text>
                {loading && <ActivityIndicator size="small" color={lightColors.grey3} />}
            </View>

            <View
                style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                {renderField('Number of Shares', customNumberOfShares, setCustomNumberOfShares)}
                {renderField('Avg Value', customAvgValue, setCustomAvgValue)}
                {renderField('Total Invested', customTotalInvested, setCustomTotalInvested)}
                {renderField(
                    'Current Investment',
                    customCurrentInvestment,
                    setCustomCurrentInvestment,
                )}
            </View>
        </View>
    );
};
