import { Colors } from '@/constants/Colors';
import { lightColors } from '@rneui/themed';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        flexDirection: 'column',
    },
    loginContainer: {
        padding: 10,
        margin: 10,
        justifyContent: 'center',
        flex: 1,
    },
    textInputContainer: {
        backgroundColor: Colors.light.background,
    },
    buttonContainer: {
        backgroundColor: lightColors.primary,
        borderRadius: 3,
        width: '100%',
    },
    underlineButton: {
        textDecorationLine: 'underline',
        color: lightColors.primary,
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
    logo: {
        width: 150,
        height: 150,
        alignSelf: 'center',
        marginTop: '50%',
    },
});
