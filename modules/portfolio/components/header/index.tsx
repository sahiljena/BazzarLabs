import { Text } from '@rneui/themed';
import { View } from 'react-native';
import { styles } from './styles';
import { PortfolioValueState } from '../../hooks/use-get-portfolio';
import { formatAmount } from '@/utils/format-amount';

interface EquityHeaderProps {
    currentPortfolio: PortfolioValueState;
}

export const EquityHeader = ({ currentPortfolio }: EquityHeaderProps) => {
    const isNegative = currentPortfolio.dayReturns < 0;
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <View>
                    <Text style={styles.totalInvestedText}>Total Invested</Text>
                    <Text style={styles.totalInvestedValue}>
                        ₹{formatAmount(Number(currentPortfolio.totalInvested?.toFixed(2)))}
                    </Text>
                </View>
                <View>
                    <Text style={styles.currentInvestmentText}>Current Investment</Text>
                    <Text style={styles.currentInvestmentValue}>
                        ₹{formatAmount(Number(currentPortfolio.currentInvestment?.toFixed(2)))}
                    </Text>
                </View>
            </View>
            <View style={styles.bodyContainer}>
                <View>
                    <Text style={styles.totalReturnsText}>Total Returns</Text>
                    <Text
                        style={[styles.totalReturnsValue, { color: isNegative ? 'red' : 'green' }]}>
                        ₹{formatAmount(Number(currentPortfolio.totalReturns?.toFixed(2)))}
                    </Text>
                </View>
                <View>
                    <Text style={styles.dayReturnsText}>Day Returns</Text>
                    <Text style={[styles.dayReturnsValue, { color: isNegative ? 'red' : 'green' }]}>
                        ₹{formatAmount(Number(currentPortfolio.dayReturns?.toFixed(2)))}
                    </Text>
                </View>
            </View>
        </View>
    );
};
