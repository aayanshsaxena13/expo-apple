import { BlurView } from "expo-blur";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { JSX } from "react";
import { Modal, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const supportsGlass = isLiquidGlassAvailable();

export default function BottomSheet(props: {
    visible: boolean;
    setVisible: (i: boolean) => void;
    children: JSX.Element
}) {
    const insets = useSafeAreaInsets();
    return (
        <Modal visible={props.visible} animationType="slide" transparent>
            <Pressable style={{
                borderTopLeftRadius: 36,
                borderTopRightRadius: 36,
                width: "100%",
                marginBottom: insets.bottom,
                marginLeft: insets.left,
                marginRight: insets.right,
                marginTop: insets.top,
                height: "100%",
            }} onPress={() => props.setVisible(false)}>
                {supportsGlass ?
                    <GlassView style={{
                        height: "100%",
                        borderTopLeftRadius: 36,
                        borderTopRightRadius: 36,
                        padding: 8,
                        width: "100%",
                    }}>
                        {props.children}
                    </GlassView> :
                    <BlurView style={{
                        height: "100%",
                        borderTopLeftRadius: 36,
                        borderTopRightRadius: 36,
                        padding: 8,
                        width: "100%",
                        overflow: "hidden"
                    }}>
                        {props.children}
                    </BlurView>
                }
            </Pressable>
        </Modal>
    )
}