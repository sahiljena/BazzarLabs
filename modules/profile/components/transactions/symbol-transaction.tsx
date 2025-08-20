import { View, Text } from 'react-native';
import React from 'react';
import { EquityTransaction } from '@/interface/equity-transaction';
import { styles } from './styles';
import { Icon, lightColors } from '@rneui/themed';
import { timeAgo } from '@/utils/time-ago';
import { formatAmount } from '@/utils/format-amount';

export const SymbolTransactionItem = ({ transaction }: { transaction: EquityTransaction }) => {
    const {
        transaction_id = '',
        transaction_type = '',
        symbol = '',
        quantity = 0,
        price = 0,
    } = transaction;

    const timeAgoText = timeAgo(transaction?.created_at);
    const getAmountColor = () => {
        if (transaction?.transaction_type === 'equity_buy') {
            return lightColors.success;
        }
        return lightColors.error;
    };

    const getIconType = () => {
        if (transaction?.transaction_type === 'equity_buy') {
            return 'arrow-down-left';
        }
        return 'arrow-up-right';
    };

    return (
        <View style={styles.transactionItemContainer}>
            <View style={styles.transactionItemTextContainer}>
                <Icon size={20} name={getIconType()} type="feather" color={getAmountColor()} />
                <Text style={styles.transactionItemAmount}>{symbol}</Text>
                <Text></Text>
            </View>
            <View>
                <Text style={[{ fontWeight: 'bold', color: getAmountColor() }]}>
                    ₹ {price} x {quantity}
                </Text>
                <Text>₹{formatAmount(quantity * price)}</Text>

                <Text style={{ fontSize: 10 }}>{timeAgoText}</Text>
            </View>
        </View>
    );
};
