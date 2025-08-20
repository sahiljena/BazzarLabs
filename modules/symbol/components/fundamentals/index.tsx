import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { ListItem, Divider } from '@rneui/themed';
import { EquityTradeInfo } from 'stock-nse-india/build/interface';
import { styles } from './styles';

interface FundamentalsAccordionProps {
    tradeInfo: EquityTradeInfo;
}

export const FundamentalsAccordion = ({ tradeInfo }: FundamentalsAccordionProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleToggle = () => setIsOpen(!isOpen);

    const fundamentals = [
        {
            title: 'Total Traded Volume',
            value:
                tradeInfo?.marketDeptOrderBook?.tradeInfo.totalTradedVolume?.toLocaleString() ??
                '-',
        },
        {
            title: 'Total Traded Value (₹)',
            value:
                tradeInfo?.marketDeptOrderBook?.tradeInfo.totalTradedValue?.toLocaleString() ?? '-',
        },
        {
            title: 'Market Cap (₹)',
            value:
                tradeInfo?.marketDeptOrderBook?.tradeInfo.totalMarketCap?.toLocaleString() ?? '-',
        },
        {
            title: 'Free-Float Market Cap (₹)',
            value: tradeInfo?.marketDeptOrderBook?.tradeInfo.ffmc?.toLocaleString() ?? '-',
        },
        {
            title: 'Impact Cost (%)',
            value: tradeInfo?.marketDeptOrderBook?.tradeInfo.impactCost?.toFixed(2) ?? '-',
        },
        {
            title: 'Security VaR (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.securityVar?.toFixed(2) ?? '-',
        },
        {
            title: 'Index VaR (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.indexVar?.toFixed(2) ?? '-',
        },
        {
            title: 'VaR Margin (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.varMargin?.toFixed(2) ?? '-',
        },
        {
            title: 'Extreme Loss Margin (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.extremeLossMargin?.toFixed(2) ?? '-',
        },
        {
            title: 'Adhoc Margin (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.adhocMargin?.toFixed(2) ?? '-',
        },
        {
            title: 'Applicable Margin (%)',
            value: tradeInfo?.marketDeptOrderBook?.valueAtRisk.applicableMargin?.toFixed(2) ?? '-',
        },
        {
            title: 'Quantity Traded',
            value: tradeInfo?.securityWiseDP?.quantityTraded?.toLocaleString() ?? '-',
        },
        {
            title: 'Delivery Quantity',
            value: tradeInfo?.securityWiseDP?.deliveryQuantity?.toLocaleString() ?? '-',
        },
        {
            title: 'Delivery %',
            value: tradeInfo?.securityWiseDP?.deliveryToTradedQuantity?.toFixed(2) + '%' ?? '-',
        },
        {
            title: 'Last Delivery Date',
            value: tradeInfo?.securityWiseDP?.secWiseDelPosDate ?? '-',
        },
    ];

    return (
        <View style={styles.card}>
            <ListItem.Accordion
                isExpanded={isOpen}
                onPress={handleToggle}
                containerStyle={{ justifyContent: 'space-between' }}
                content={<Text style={{ fontSize: 16, fontWeight: 'bold' }}>Fundamentals</Text>}>
                <View style={{ backgroundColor: 'white' }}>
                    {fundamentals.map((item, idx) => (
                        <View key={idx}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    paddingVertical: 10,
                                    paddingHorizontal: 16,
                                }}>
                                <Text style={{ fontSize: 14, color: '#333' }}>{item.title}</Text>
                                <Text style={{ fontWeight: 'bold', color: '#000' }}>
                                    {item.value}
                                </Text>
                            </View>
                            {idx < fundamentals.length - 1 && (
                                <Divider style={{ marginHorizontal: 16 }} />
                            )}
                        </View>
                    ))}
                </View>
            </ListItem.Accordion>
        </View>
    );
};
