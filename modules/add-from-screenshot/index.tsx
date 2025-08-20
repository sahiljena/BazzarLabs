import { ScreenHeader } from '@/components/screen-header';
import { KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useAddToPortfolio } from './use-add-to-portfolio';
import { PortfolioData } from '../portfolio/hooks/use-get-portfolio';
import { EquityCard } from './components/equity-card';
import { Text } from '@rneui/themed';
import { styles } from './styles';
export const AddFromScreenshotModule = () => {
    const { portfolioData, loadingMap, isLoading, handleAddToPortfolio } = useAddToPortfolio();
    return (
        <>
            <ScreenHeader title="Add to Portfolio" showLoading={isLoading} />

            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
                    <ScrollView
                        contentContainerStyle={{ padding: 16, gap: 10 }}
                        keyboardShouldPersistTaps="handled">
                        {portfolioData.map((item: PortfolioData) => (
                            <EquityCard
                                key={item.symbol}
                                {...item}
                                loading={loadingMap[item.symbol]}
                            />
                        ))}
                    </ScrollView>
                    <TouchableOpacity
                        disabled={isLoading}
                        style={styles.bottomSheetButton}
                        onPress={handleAddToPortfolio}>
                        <Text style={styles.bottomSheetButtonText}>Add 🚀</Text>
                    </TouchableOpacity>
                </KeyboardAvoidingView>
            </View>
        </>
    );
};
