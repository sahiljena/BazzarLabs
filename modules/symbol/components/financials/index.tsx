import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { lightColors, ListItem, Tab, TabView } from '@rneui/themed';
import { styles } from './styles';
import { BarChart } from 'react-native-gifted-charts';
import { EquityCorporateInfo, EquityInfo } from 'stock-nse-india/build/interface';
import { useFinancials } from './hooks';
import { FinancialBarChart } from './bar-chart';

interface FinancialData {
    companyInfo?: EquityCorporateInfo;
}

export const CompanyFinancials = ({ companyInfo }: FinancialData) => {
    const [isOpen, setIsOpen] = useState(true);
    const [index, setIndex] = useState(0);
    const { generateBarChartData } = useFinancials();
    const handleOpen = () => {
        setIsOpen(!isOpen);
    };

    const { incomeData, expenditureData, profitLossData } = generateBarChartData(companyInfo);

    return (
        <View style={styles.container}>
            <ListItem.Accordion
                isExpanded={isOpen}
                onPress={handleOpen}
                content={<Text style={styles.title}>Company Financials</Text>}>
                <View style={{ flex: 1, height: '100%' }}>
                    <Tab
                        value={index}
                        onChange={e => setIndex(e)}
                        indicatorStyle={{
                            backgroundColor: lightColors.primary,
                            height: 3,
                        }}>
                        <Tab.Item
                            title="Income"
                            titleStyle={{ fontSize: 12, color: lightColors.primary }}
                        />
                        <Tab.Item
                            title="Expenditure"
                            titleStyle={{ fontSize: 12, color: lightColors.primary }}
                        />
                        <Tab.Item
                            title="Profit/Loss"
                            titleStyle={{ fontSize: 12, color: lightColors.primary }}
                        />
                    </Tab>
                    <TabView value={index} onChange={setIndex} animationType="spring">
                        <TabView.Item style={{ flex: 1, backgroundColor: 'red', width: '100%' }}>
                            <View
                                style={{
                                    flex: 1,
                                    width: '100%',
                                    padding: 10,
                                }}>
                                <FinancialBarChart data={incomeData} />
                            </View>
                        </TabView.Item>
                        <TabView.Item style={{ backgroundColor: 'blue', width: '100%' }}>
                            <View
                                style={{
                                    flex: 1,
                                    width: '100%',
                                    padding: 10,
                                }}>
                                <FinancialBarChart data={expenditureData} />
                            </View>
                        </TabView.Item>
                        <TabView.Item style={{ backgroundColor: 'green', width: '100%' }}>
                            <View
                                style={{
                                    flex: 1,
                                    width: '100%',
                                    padding: 10,
                                }}>
                                <FinancialBarChart data={profitLossData} />
                            </View>
                        </TabView.Item>
                    </TabView>
                </View>
            </ListItem.Accordion>
        </View>
    );
};
