import { lightColors } from "@rneui/base";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    footerText: {
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 10,
        justifyContent: 'center',
        color: lightColors.grey3,
        fontSize: 12,
    },
    imagePreview: {
        width: 300,
        height: 500,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: lightColors.grey3,
    },
    bottomSheetContainer: {
        padding: 20,
        gap: 10,
        height: 450,
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    bottomSheetTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    bottomSheetButton: {
        backgroundColor: lightColors.primary,
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomSheetButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
