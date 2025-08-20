import { lightColors } from "@rneui/base";
import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 10,
        shadowColor: Platform.select({ios:lightColors.grey5, android:lightColors.black}),
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 1,
        shadowRadius: 3.84,
        elevation: 12,
        gap: 10,
        justifyContent: 'space-evenly',
        borderTopWidth:1,
        borderTopColor:lightColors.grey5
    },
});