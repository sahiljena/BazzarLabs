import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        margin: 10,
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'lightgray',
        justifyContent: 'space-between',
    },
    headerContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 10,
    },
    bodyContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 10,
    },
    totalInvestedText: {
        fontSize: 12,
        color: lightColors.grey2,
    },
    totalInvestedValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: lightColors.primary,
    },
    currentInvestmentText: {
        fontSize: 12,
        color: lightColors.grey2,
    },
    currentInvestmentValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: lightColors.primary,
    },
    totalReturnsText: {
        fontSize: 12,
        color: lightColors.grey2,
    },
    totalReturnsValue: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    dayReturnsText: {
        fontSize: 12,
        color: lightColors.grey2,
    },
    dayReturnsValue: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});
