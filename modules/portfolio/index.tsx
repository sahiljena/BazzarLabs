import { View, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import { styles } from './styles';
import { useGetPortfolio } from './hooks/use-get-portfolio';
import { ScreenHeader } from '@/components/screen-header';
import { EquityDetails } from './components/equity-details';
import { EquityHeader } from './components/header';
import { Icon, Image, lightColors, Text } from '@rneui/themed';
import { BottomSheet } from '@rneui/themed';
import { useGetPortfolioFromImg } from './hooks/use-get-portofilio-from-img';

export const PortfolioModule = () => {
    const { currentPortfolio, isPortfolioLoading, portfolioList, loadPortfolio } =
        useGetPortfolio();

    const {
        handlePickDocument,
        handleAddFromScreenshot,
        isAddFromScreenshotVisible,
        loading,
        images,
        setIsAddFromScreenshotVisible,
        statusMessage,
        isReady,
    } = useGetPortfolioFromImg();

    return (
        <View style={styles.container}>
            <ScreenHeader
                title="Portfolio"
                showLoading={isPortfolioLoading}
                rightComponent={
                    <TouchableOpacity onPress={handlePickDocument}>
                        <Icon name="add" type="ionicon" />
                    </TouchableOpacity>
                }
            />
            <EquityHeader currentPortfolio={currentPortfolio} />

            <FlatList
                refreshControl={
                    <RefreshControl refreshing={isPortfolioLoading} onRefresh={loadPortfolio} />
                }
                data={portfolioList}
                renderItem={({ item }) => <EquityDetails key={item.symbol} symbolData={item} />}
                ListFooterComponent={
                    <Text style={styles.footerText}>
                        {'<< '} Pull to refresh {' >>'}
                    </Text>
                }
            />
            <BottomSheet
                isVisible={isAddFromScreenshotVisible}
                onBackdropPress={() => setIsAddFromScreenshotVisible(false)}>
                <View style={styles.bottomSheetContainer}>
                    <Text style={styles.bottomSheetTitle}>Add to Portfolio from screenshot</Text>

                    <FlatList
                        horizontal
                        contentContainerStyle={{
                            gap: 20,
                            flex: 1,
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        data={images?.assets}
                        renderItem={({ item }) => (
                            <Image source={{ uri: item.uri }} style={styles.imagePreview} />
                        )}
                    />
                    <TouchableOpacity
                        disabled={!isReady}
                        style={styles.bottomSheetButton}
                        onPress={handleAddFromScreenshot}>
                        {!isReady ? (
                            <Text style={styles.bottomSheetButtonText}>Getting Ready...</Text>
                        ) : loading ? (
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                <ActivityIndicator size="small" color={lightColors.white} />
                                <Text style={{ color: lightColors.white }}>{statusMessage}</Text>
                            </View>
                        ) : (
                            <Text style={styles.bottomSheetButtonText}>Process ✨</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </BottomSheet>
        </View>
    );
};
