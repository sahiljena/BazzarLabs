import { ScrollView, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useCorporateInfo } from '@/hooks/use-corporate-info';
import { View } from 'react-native';
import { Button } from '@rneui/themed';
import { ScreenHeader } from '@/components/screen-header';
import { useGetEquityDetails } from '@/hooks/use-get-equity-details';
import { ShareHoldingPattern } from './components/share-holding-pattern';
import { CompanyFinancials } from './components/financials';
import { useSymbolIntraDayData } from './hooks/use-symbol-intraday-data';
import { useGetEquityTradeInfo } from './hooks/use-get-tradeinfo';
import { IntradayChart } from './components/intra-day-chart';
import { IntradayData } from 'stock-nse-india/build/interface';
import { TradeInfoCard } from './components/trade-info';
import { MarketDepthTable } from './components/market-depth-table';
import { FundamentalsAccordion } from './components/fundamentals';
import { getGeminiResponse } from '@/apis';
import ErrorBoundary from 'react-native-error-boundary';

export const SymbolModule = () => {
    const { symbol } = useLocalSearchParams();
    const { corporateInfo, isLoading, error } = useCorporateInfo(symbol as string);
    const { equityDetails, isEquityDetailsLoading } = useGetEquityDetails(symbol as string);

    const [selectedShareHoldingPatternDate, setSelectedShareHoldingPatternDate] =
        useState<string>('');

    const isNegative = equityDetails?.priceInfo?.change && equityDetails?.priceInfo?.change < 0;

    const { tradeInfo } = useGetEquityTradeInfo({ symbol: symbol as string });

    const { intradayInfo } = useSymbolIntraDayData({
        symbol: symbol as string,
    });

    const getData = async () => {
        const response = await getGeminiResponse(
            `GIVE ADVICE WETHER I SHOULD BUY THIS STOCK OR NOT, GIVEN THE CURRENT SCENEARIOS OF THE COUNTRY, GLOBAL MARKET, ISSUES AND COMPANY IMAGE, HERE IS ARE THE STOCK INFO-> CORPORATE INFO : ${corporateInfo}, EQUITY DETAILS: ${equityDetails}, TRADE INFO : ${tradeInfo}`,
        );
        console.log('gemini', response);
    };

    useEffect(() => {
        if (
            corporateInfo?.shareholdings_patterns &&
            equityDetails?.priceInfo &&
            tradeInfo?.marketDeptOrderBook
        )
            getData();
    }, [corporateInfo, equityDetails, tradeInfo]);

    const CustomFallback = (props: { error: Error; resetError: Function }) => (
        <View>
            <Text>Something happened!</Text>
            <Text>{props.error.toString()}</Text>
            <Button onPress={props.resetError} title={'Try again'} />
        </View>
    );

    if (error) {
        return <Text>Error: {error}</Text>;
    }
    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <ScreenHeader
                showLoading={isEquityDetailsLoading || isLoading}
                title={equityDetails?.info?.companyName as string}
                subtitle={`${symbol} - ${equityDetails?.info?.industry}` as string}
            />
            <ScrollView style={{ backgroundColor: 'white' }}>
                <View style={{ padding: 10 }}>
                    <Text style={{ fontSize: 30, fontWeight: 'bold' }}>
                        ₹{equityDetails?.priceInfo?.lastPrice}
                    </Text>
                    <Text style={{ fontSize: 12, color: isNegative ? 'red' : 'green' }}>
                        {equityDetails?.priceInfo?.change?.toFixed(2)} (
                        {equityDetails?.priceInfo?.pChange?.toFixed(2)}%)
                    </Text>
                </View>

                <ErrorBoundary FallbackComponent={CustomFallback}>
                    <IntradayChart data={intradayInfo as unknown as IntradayData} />
                </ErrorBoundary>

                <TradeInfoCard
                    tradeInfo={tradeInfo?.marketDeptOrderBook}
                    priceInfo={equityDetails?.priceInfo}
                />

                <FundamentalsAccordion tradeInfo={tradeInfo} />

                <MarketDepthTable
                    bid={tradeInfo?.marketDeptOrderBook?.bid || []}
                    ask={tradeInfo?.marketDeptOrderBook?.ask || []}
                />

                <ShareHoldingPattern
                    shareholdingsPatterns={corporateInfo?.shareholdings_patterns}
                    selectedShareHoldingPatternDate={selectedShareHoldingPatternDate}
                    setSelectedShareHoldingPatternDate={setSelectedShareHoldingPatternDate}
                />
                <CompanyFinancials companyInfo={corporateInfo} />
                <View style={{ height: 300 }} />
            </ScrollView>
            <View
                style={{
                    padding: 10,
                    flexDirection: 'row',
                    gap: 1,
                    justifyContent: 'space-between',
                }}>
                <Button
                    buttonStyle={{ width: '85%', margin: 5 }}
                    title="Buy"
                    onPress={() => router.push(`/symbol/buy/${symbol}`)}
                />
                <Button
                    buttonStyle={{ width: '85%', margin: 5 }}
                    onPress={() => router.push(`/symbol/sell/${symbol}`)}
                    title="Sell"
                    type="outline"
                />
            </View>
        </View>
    );
};
