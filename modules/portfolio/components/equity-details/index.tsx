import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Text } from '@rneui/themed';
import { PortfolioData } from '../../hooks/use-get-portfolio';
import { router } from 'expo-router';
import { formatAmount } from '@/utils/format-amount';

interface EquityDetailsProps {
    symbolData: PortfolioData;
}

export const EquityDetails = ({ symbolData }: EquityDetailsProps) => {
    const isNegative = symbolData.currentInvestment < symbolData.totalInvested;

    return (
        <TouchableOpacity
            onPress={() => {
                router.push(`/symbol/${symbolData.symbol}`);
            }}
            style={styles.container}>
            <View style={styles.bodyContainer}>
                <View style={styles.header}>
                    <Text style={styles.headerText}>{symbolData.companyName}</Text>
                    <Text style={styles.headerSubText}>
                        {symbolData.numberOfShares} shares x ₹{symbolData.avgValue?.toFixed(2)}
                    </Text>
                </View>
                <View style={styles.body}>
                    <Text style={{ color: isNegative ? 'red' : 'green' }}>
                        ₹{formatAmount(Number(symbolData.currentInvestment?.toFixed(2)))}
                    </Text>
                    <Text>(₹{formatAmount(Number(symbolData.totalInvested?.toFixed(2)))})</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};
