import { ScreenHeader } from '@/components/screen-header';
import { FlatList, ScrollView, View } from 'react-native';
import React from 'react';
import { useMarketStatus } from '@/hooks/use-market-status';
import { useHomePage } from './hooks/use-home-page';
import { IndexCard } from './components/index-card';
import { Chip, Image, Text } from '@rneui/themed';
import { LogoText } from '@/components/logo';
import { EquityCard } from './components/equit-card';

export const HomeModule = () => {
    const { data, isFetching: isMarketStatusFetching } = useMarketStatus();
    const {
        activeEquities,
        isActiveEquityLoading,
        mostActiveByValue,
        mostActiveByVol,
        topGainers,
        topLoosers,
        snapshotOptions,
        handleSnapShotClick,
        selectedSnapShotType,
    } = useHomePage();

    const renderSnapShotType = () => {
        switch (selectedSnapShotType.type) {
            case 'G':
                return (
                    <FlatList
                        data={topGainers}
                        renderItem={({ item }) => <EquityCard {...item} />}
                    />
                );
            case 'L':
                return (
                    <FlatList
                        data={topLoosers}
                        renderItem={({ item }) => <EquityCard {...item} />}
                    />
                );
            case 'MAVA':
                return (
                    <FlatList
                        data={mostActiveByValue}
                        renderItem={({ item }) => <EquityCard {...item} />}
                    />
                );
            case 'MAVO':
                return (
                    <FlatList
                        data={mostActiveByVol}
                        renderItem={({ item }) => <EquityCard {...item} />}
                    />
                );
            default:
                return <Text></Text>;
        }
    };

    return (
        <>
            <ScreenHeader
                showLoading={isMarketStatusFetching || isActiveEquityLoading}
                title="bazzarLab"
                rightComponent={<LogoText />}
                leftComponent={<Image />}
                subtitle={
                    data?.marketState?.[0]?.marketStatus === 'Close'
                        ? 'Marked is currently closed'
                        : ''
                }
            />

            <ScrollView style={{ backgroundColor: 'white', flex: 1 }}>
                <View>
                    <FlatList
                        horizontal
                        data={activeEquities}
                        keyExtractor={data => data?.indexName}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }) => {
                            return <IndexCard {...item} />;
                        }}
                    />
                </View>
                <View>
                    <FlatList
                        data={snapshotOptions}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={item => item.type}
                        contentContainerStyle={{
                            paddingVertical: 10,
                            paddingHorizontal: 10,
                            gap: 20,
                        }}
                        renderItem={({ item }) => {
                            const isSelected = selectedSnapShotType.type === item.type;
                            return (
                                <Chip
                                    onPress={() => handleSnapShotClick(item)}
                                    title={item.name}
                                    type={isSelected ? 'solid' : 'outline'}
                                />
                            );
                        }}
                    />
                    {renderSnapShotType()}
                </View>
            </ScrollView>
        </>
    );
};
