import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        padding: 10,
        borderWidth:1,
        borderColor:lightColors.grey4,
        margin:10,
        flex:1,
        borderRadius:8,
        gap: 8,
        flexDirection:'column'
    }
})