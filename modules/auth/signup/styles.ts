import { Colors } from "@/constants/Colors";
import { lightColors } from "@rneui/themed";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        flex: 1,
    },
    loginContainer:{
        flex: 1,
        padding:10,
        margin:10,
        justifyContent: 'center',
    },
    textInputContainer: {
        backgroundColor: Colors.light.background,
    },
    buttonContainer:{
        backgroundColor: lightColors.primary,
        borderRadius: 3,
        width:'100%',
      },
      underlineButton:{
        textDecorationLine:'underline',
        color: lightColors.primary,
        fontSize:16,
        fontWeight:'bold',
        marginTop:10,
      }
})