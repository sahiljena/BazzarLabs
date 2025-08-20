import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useBottomNavBarOptions } from './use-bottom-navbar-options';
import { styles } from './styles';
import { Icon, lightColors, Text } from '@rneui/themed';

export const BottomNavBar = () => {
    const { options } = useBottomNavBarOptions();

    return (
        <View style={styles.container}>
            {options.map(option => (
                <TouchableOpacity style={{ gap: 5 }} key={option.label} onPress={option.onPress}>
                    <Icon
                        color={lightColors.primary}
                        name={option.iconName}
                        type={option.iconType}
                        size={30}
                    />
                    {/* <Text style={{ color: lightColors.primary }}>{option.label}</Text> */}
                </TouchableOpacity>
            ))}
        </View>
    );
};
