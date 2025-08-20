import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { EquityCorporateInfo } from 'stock-nse-india/build/interface';
import { Badge, Chip, ListItem, Icon } from '@rneui/themed';
import { styles } from './styles';

interface ShareHoldingPatternProps {
    shareholdingsPatterns?: EquityCorporateInfo['shareholdings_patterns'];
    selectedShareHoldingPatternDate: string;
    setSelectedShareHoldingPatternDate: (date: string) => void;
}

export const ShareHoldingPattern = ({
    shareholdingsPatterns,
    selectedShareHoldingPatternDate,
    setSelectedShareHoldingPatternDate,
}: ShareHoldingPatternProps) => {
    const [isOpen, setIsOpen] = useState(true);

    const dateKeys = Object.keys(shareholdingsPatterns?.data ?? {})
        .sort()
        .reverse(); // latest first

    // Set latest as default
    useEffect(() => {
        if (!selectedShareHoldingPatternDate && dateKeys.length) {
            setSelectedShareHoldingPatternDate(dateKeys[0]);
        }
    }, [dateKeys]);

    const handleOpen = () => setIsOpen(!isOpen);

    const selectedData = shareholdingsPatterns?.data?.[selectedShareHoldingPatternDate] ?? [];

    return (
        <View style={styles.container}>
            <ListItem.Accordion
                isExpanded={isOpen}
                onPress={handleOpen}
                containerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}
                content={
                    <ListItem.Content>
                        <ListItem.Title style={styles.title}>Shareholding Pattern</ListItem.Title>
                    </ListItem.Content>
                }
                icon={<Icon name={isOpen ? 'chevron-up' : 'chevron-down'} type="feather" />}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.shareHoldingPatternContainer}>
                    {dateKeys.map(key => (
                        <Chip
                            key={key}
                            onPress={() => setSelectedShareHoldingPatternDate(key)}
                            title={key}
                            type={selectedShareHoldingPatternDate === key ? 'solid' : 'outline'}
                            containerStyle={styles.dateChip}
                        />
                    ))}
                </ScrollView>

                <View style={styles.shareHoldingPatternItemContainer}>
                    {selectedData.slice(0, 4).map(item => {
                        const label = Object.keys(item)[0];
                        const value = parseFloat(item[label] || '0');

                        return (
                            <View style={styles.shareHoldingPatternItem} key={label}>
                                <View style={styles.shareHoldingPatternItemContent}>
                                    <Text style={styles.shareHoldingPatternItemText}>{label}</Text>
                                    <Badge
                                        badgeStyle={styles.shareHoldingPatternItemBadge}
                                        value={`${value.toFixed(2)} %`}
                                        status="primary"
                                    />
                                </View>

                                <View style={styles.shareHoldingPatternItemBarContainer}>
                                    <View
                                        style={[
                                            styles.shareHoldingPatternItemBar,
                                            { flex: value / 100 },
                                        ]}
                                    />
                                    <View
                                        style={[
                                            styles.shareHoldingPatternItemBarEmpty,
                                            { flex: 1 - value / 100 },
                                        ]}
                                    />
                                </View>
                            </View>
                        );
                    })}
                </View>
            </ListItem.Accordion>
        </View>
    );
};
