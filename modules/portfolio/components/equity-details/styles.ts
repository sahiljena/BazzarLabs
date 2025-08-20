import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderColor:lightColors.grey4,
        paddingHorizontal: 10,
        paddingVertical: 8
    },
    bodyContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
    },
    header: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 10,
    },
    body: {
        flexDirection: 'column',
        gap: 10,
    },
    headerText:{
        color: lightColors.primary,
        fontSize: 16,
        fontWeight: 'semibold',
    },
    headerSubText:{
        color: lightColors.grey2,
        fontSize: 12,
    },
});