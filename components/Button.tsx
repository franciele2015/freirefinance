import { colors } from "@/constants/colors";
import { StyleSheet, Text, TouchableHighlight } from "react-native";

export default function Button({ children, onPress }: { children: React.ReactNode, onPress: () => void }) {
    return (
        <TouchableHighlight style={styles.background} onPress={onPress}>
            <Text style={styles.text}>{ children }</Text>
        </TouchableHighlight>
    )
}

const styles = StyleSheet.create({
    background : {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 44,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    text: {
        color: colors.baseColoursWhite,
        fontSize: 16,
        fontWeight: '600',
    }
})