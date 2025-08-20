import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    container: { 
        backgroundColor: 'white',
        padding: 20
    },
    priceInfoTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    priceInfoValue: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    balanceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    balanceTitle: {
        fontSize: 18,
        fontWeight: 'semibold',
    },
    balanceAmount: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    priceInfoContainer:{
        flexDirection: 'column',
        gap: 5,
    },
    priceBuyContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityContainer: {
       
    },
    priceSummaryContainer:{
        marginTop: 30,
        flexDirection: 'column',
        gap: 20,
    },
    balanceTitleToAdd: {
        fontSize: 16,
        fontWeight: 'bold',
        color: lightColors.grey2,
    },
});
