import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    bottomSheetButton: {
        backgroundColor: lightColors.primary,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        bottom:10,
        margin:10
    },
    bottomSheetButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
})