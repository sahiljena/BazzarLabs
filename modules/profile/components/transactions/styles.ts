import { StyleSheet } from "react-native";

export const styles  = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'white',
        padding:20,
    },
    title:{
        fontSize:20,
        fontWeight:'bold',
    },
    transactionItemContainer:{
        padding:10,
        borderWidth:1,
        borderColor:'#ccc',
        borderRadius:10,
        marginBottom:10,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
    },
    transactionItemTextContainer:{
        flexDirection:'row',
        alignItems:'center',
        gap:5,
    },
    transactionItemText:{
        fontSize:16,
        fontWeight:'bold',
    },
    transactionItemAmount:{
        fontSize:20,
        fontWeight: 'bold',
    },
    transactionTypeContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 10,
        marginTop: 10,
    },
});
