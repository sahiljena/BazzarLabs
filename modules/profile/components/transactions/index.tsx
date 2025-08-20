import { View, Text, FlatList } from 'react-native';
import React, { useState } from 'react';
import { styles } from './styles';
import { WalletTransaction } from '@/interface/wallet-transaction';
import { WalletTransactionItem } from './wallet-transaction';
import { Chip, ListItem } from '@rneui/themed';
import { EquityTransaction } from '@/interface/equity-transaction';
import { SymbolTransactionItem } from './symbol-transaction';
interface TransactionsProps {
    walletTransactions: WalletTransaction[];
    equityTransactions: EquityTransaction[];
}

export const Transactions = ({ walletTransactions, equityTransactions }: TransactionsProps) => {
    const [selectedTransactionType, setSelectedTransactionType] = useState<'wallet' | 'equity'>(
        'wallet',
    );
    const [isOpen, setIsOpen] = useState(true);
    return (
        <View style={styles.container}>
            <ListItem.Accordion
                isExpanded={isOpen}
                onPress={() => setIsOpen(!isOpen)}
                containerStyle={{ padding: 4 }}
                content={<Text style={styles.title}>Transactions</Text>}>
                <View style={styles.transactionTypeContainer}>
                    <Chip
                        onPress={() => setSelectedTransactionType('wallet')}
                        title="Wallet"
                        type={selectedTransactionType === 'wallet' ? 'solid' : 'outline'}
                    />
                    <Chip
                        onPress={() => setSelectedTransactionType('equity')}
                        title="Equity"
                        type={selectedTransactionType === 'equity' ? 'solid' : 'outline'}
                    />
                </View>
                <FlatList
                    data={
                        selectedTransactionType === 'wallet'
                            ? walletTransactions
                            : equityTransactions
                    }
                    renderItem={({ item }) =>
                        selectedTransactionType === 'wallet' ? (
                            <WalletTransactionItem transaction={item} />
                        ) : (
                            <SymbolTransactionItem transaction={item} />
                        )
                    }
                    keyExtractor={item => item.transaction_id}
                />
            </ListItem.Accordion>
        </View>
    );
};
