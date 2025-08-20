import { View, Text } from 'react-native';
import React from 'react';
import { WalletTransaction } from '@/interface/wallet-transaction';
import { styles } from './styles';
import { timeAgo } from '@/utils/time-ago';
import { lightColors } from '@rneui/base';
import { Icon } from '@rneui/themed';
import { formatAmount } from '@/utils/format-amount';

export const WalletTransactionItem = ({ transaction }: { transaction: WalletTransaction }) => {
    const timeAgoText = timeAgo(transaction?.created_at);
    const getAmountColor = () => {
        if (transaction?.transaction_type === 'credit_direct') {
            return lightColors.success;
        }
        return lightColors.error;
    };

    const getIconType = () => {
        if (transaction?.transaction_type === 'credit_direct') {
            return 'arrow-down-left';
        }
        return 'arrow-up-right';
    };

    return (
        <View style={styles.transactionItemContainer}>
            <View style={styles.transactionItemTextContainer}>
                <Icon size={20} name={getIconType()} type="feather" color={getAmountColor()} />
                <Text style={[styles.transactionItemAmount, { color: getAmountColor() }]}>
                    ₹ {formatAmount(transaction?.amount)}
                </Text>
            </View>
            <View>
                <Text>Txn ID: {transaction?.transaction_id?.slice(0, 8)?.toUpperCase()}...</Text>
                <Text>{timeAgoText}</Text>
            </View>
        </View>
    );
};
