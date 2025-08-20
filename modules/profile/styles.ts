import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        alignSelf: 'center',
    },
    email: {
        fontSize: 16,
        alignSelf: 'center',
    },
    balanceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        padding: 20,
    },
    balanceAmount: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    balanceText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    balanceTextContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
      
    },
    transactionContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 20,
    },
    transactionText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    addBalanceContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 20,
        gap: 10,
    },
    addBalanceTextContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    addBalanceText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    addBalanceInputContainer: {
        flexDirection: 'column',
        gap: 0,
    },
});
