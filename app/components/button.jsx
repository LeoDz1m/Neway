import {Pressable, StyleSheet} from "react-native";

interface IButtonProps{
    children: React.ReactNode;
    width?: number | string;
    onPress?: ()=> void;
    variant?: "primaria" | "secundaria";

}

export const Button = ({
    children,
    width =     "100%",
    variant = "primaria",
    onPress,
}:  IButtonProps) => {
    return(
        <Pressable
        onPress={onPress}
        style={({pressed})=>[
            styles.button,
            variant ==="secundaria" && styles.secundaria,
            {width},
            pressed && style.buttonPressed
        ]}
        >
            {children}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 13,
        borderRadius: 18,
        backgroundColor: "blue",
        alignItems: 'center',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.25)'
    },
    secundaria: {
        backgroundColor: "white",
        borderWidth: 2,
        borderColor: "Blue"
    },
    buttonPressed:{
    opacity: 0.5,
}
    

})


