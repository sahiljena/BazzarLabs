import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";
 
 export const styles = StyleSheet.create({
     headerTitle: {
         fontSize: 16,
         fontWeight: 'bold',
     },
     container: { 
         backgroundColor: 'white',
         padding: 20,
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
         marginBottom: 20,
     },
     balanceTitle: {
         fontSize: 18,
         fontWeight: 'semibold',
     },
     balanceAmount: {
         fontSize: 20,
         fontWeight: 'bold',
     },
     priceInfoContainer: {
         flexDirection: 'column',
         gap: 5,
     },
     priceSellContainer: {
         flexDirection: 'row',
         justifyContent: 'space-between',
         alignItems: 'center',
     },
     quantityContainer: {
         marginVertical: 10,
     },
     priceSummaryContainer: {
         marginTop: 30,
         flexDirection: 'column',
         gap: 20,
     },
     balanceTitleToAdd: {
         fontSize: 16,
         fontWeight: 'bold',
         color: lightColors.grey2,
     },
     sellPriceInfoContainer: {
         flexDirection: 'column',
         gap: 10,
     },
     errorText: {
         color: 'red',
         fontSize: 14,
         marginTop: 10,
     },
     sellButton: {
         marginTop: 20,
         backgroundColor: '#ff4d4d',  // Red for sell button
         borderRadius: 5,
         paddingVertical: 15,
     },
     disabledSellButton: {
         backgroundColor: lightColors.grey2,  // Grey when button is disabled
     },
 });
 