import { View, Text } from 'react-native';
import React from 'react';
import { Icon, lightColors, Skeleton } from '@rneui/themed';
import { ListItem } from '@rneui/themed';
import { router } from 'expo-router';

interface ScreenHeaderProps {
    title: string;
    subtitle?: string;
    onBackPress?: () => void;
    showLoading?: boolean;
    rightComponent?: React.ReactNode;
    leftComponent?: React.ReactNode;
}

export const ScreenHeader = ({
    title,
    subtitle,
    onBackPress,
    showLoading = false,
    rightComponent,
    leftComponent,
}: ScreenHeaderProps) => {
    const handleBackPress = () => {
        if (onBackPress) {
            onBackPress();
            return;
        }
        router.back();
    };
    return (
        <>
            <ListItem
                containerStyle={{
                    shadowColor: lightColors.grey5,
                    shadowOffset: {
                        width: 0,
                        height: 12,
                    },
                    shadowOpacity: 0.58,
                    shadowRadius: 16.0,
                    elevation: 24,
                    borderBottomWidth: 1,
                    borderColor: lightColors.grey5,
                }}>
                {leftComponent ? (
                    <>{leftComponent}</>
                ) : (
                    <>
                        {router?.canGoBack() && (
                            <Icon
                                name="chevron-back-outline"
                                type="ionicon"
                                color="grey"
                                onPress={handleBackPress}
                            />
                        )}
                        <ListItem.Content>
                            <ListItem.Title style={{ fontSize: 20, fontWeight: 'bold' }}>
                                {title}
                            </ListItem.Title>
                            {subtitle && <ListItem.Subtitle>{subtitle}</ListItem.Subtitle>}
                        </ListItem.Content>
                    </>
                )}
                {rightComponent}
            </ListItem>
            {showLoading && (
                <Skeleton
                    skeletonStyle={{ backgroundColor: lightColors.primary }}
                    animation="wave"
                    height={3}
                />
            )}
        </>
    );
};
