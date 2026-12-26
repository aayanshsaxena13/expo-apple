import { View } from "react-native";
import { Paragraph } from "./RichText";
import { themes } from "./constants/themes";

export default function Bubble({ children, margin, alignment, color }: { children?: string; margin?: number; alignment?: "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline" | undefined; color?: string; }) {
    return (
        <View style={{
            alignSelf: alignment,
            margin: margin,
            backgroundColor: color ? color : themes.blue.primary,
            padding: 8,
            borderTopRightRadius: 12,
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 12,
        }}>
            <Paragraph>{children}</Paragraph>
        </View>
    )
}