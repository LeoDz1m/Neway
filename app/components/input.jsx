import {StyleSheet, Text, TextInput, View} from 'react-native';
import {typography} from '../globalstyles/fonts';

interface IInputProps {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    width?: string | number;

}

export const Input = ({
    label,
    placeholder,
    value,
    onChangeText,
    width = "100%"
    
}: IInputProps) => {
    
    return (
        <View style={[styles.inputcontainer, {width}]}>
        {label && <Text style={typography.principal}>{label}</Text>}
        <TextInput
        styles={styles.input}
        placeholder={placeholder} 
        value={value}
        onChangeText={onChangeText}
        />   
          </View>
    )
}

const styles = StyleSheet.create({
    inputcontainer: {
        marginVertical: 8,
        alignSelf: "center"
    
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: "White",
        borderRadius: 6,
        padding: 12,
        fontSize: 16,
        backgroundColor: "#fff",
        justifyContent: "center"
    }
})
