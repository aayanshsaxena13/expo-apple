import { Pressable, Animated, Dimensions } from "react-native";
import { Paragraph } from "./RichText";
import { JSX, useRef } from "react";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { BlurView } from "expo-blur";

const dim = Dimensions.get("window");
const supportsGlass = isLiquidGlassAvailable();

export function Button(props: {
    onPress?: () => void;
    children?: string;
    color?: string;
    margin?: number;
    disabled?: boolean;
    alignment?: "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline" | undefined;
    secondaryColor?: string;
    variant?: "regular" | "capsule",
}) {
    return (
        <>
            {props.variant === "regular" ?
                <Pressable onPress={props.onPress} style={({ pressed }) => [{
                    alignSelf: props.alignment,
                    margin: props.margin,
                    backgroundColor: !pressed ? props.color : !props.disabled ? props.secondaryColor : props.secondaryColor,
                    opacity: !pressed ? 1 : 0.75,
                    padding: 8,
                    borderRadius: 12,
                    overflow: "hidden",
                }]}>
                    <Paragraph alignment={"center"}>{props.children}</Paragraph>
                </Pressable> :
                <Pressable style={({ pressed }) => [{
                    borderRadius: 12,
                    overflow: "hidden",
                    padding: 8,
                    alignSelf: props.alignment,
                    margin: props.margin,
                    backgroundColor: !pressed ? "rgba(36, 36, 36, 0.2)" : !props.disabled ? "rgba(72, 72, 72, 0.2)" : "rgba(72, 72, 72, 0.2)",
                }]} onPress={props.onPress}>
                    <Paragraph color={props.color} alignment={"center"}>{props.children}</Paragraph>
                </Pressable>
            }
        </>
    );
}

export function GlassButton(props: {
    onPress?: () => void;
    children?: JSX.Element;
    margin?: number;
    disabled?: boolean;
    alignment?: "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline" | undefined;
    variant: "regular" | "toolbar";
    color?: string;
}) {
    const scale = useRef(new Animated.Value(1)).current;

    const onPressIn = Animated.spring(scale, {
        toValue: 1.2,
        useNativeDriver: true,
    });

    const onLongPress = Animated.spring(scale, {
        toValue: 1.2,
        useNativeDriver: true,
    });

    const onPressOut = Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
    });

    return (
        <>
            {supportsGlass && props.variant === "regular" &&
                <Pressable disabled={props.disabled} onLongPress={() => onLongPress.start()} onPressIn={() => onPressIn.start()} onPressOut={() => onPressOut.start()} onPress={props.onPress}>
                    <Animated.View style={{
                        transform: [{ scale: scale }],
                    }}>
                        <GlassView style={{
                            padding: 8,
                            margin: props.margin,
                            alignSelf: props.alignment,
                            borderRadius: 12,
                            backgroundColor: props?.color
                        }} glassEffectStyle={props.disabled ? "clear" : "regular"}>
                            {props.children}
                        </GlassView>
                    </Animated.View >
                </Pressable>
            }
            {
                !supportsGlass && props.variant === "regular" &&
                <Pressable disabled={props.disabled} onLongPress={() => onLongPress.start()} onPressIn={() => onPressIn.start()} onPressOut={() => onPressOut.start()} onPress={props.onPress}>
                    <Animated.View style={{
                        transform: [{ scale: scale }],
                    }}>
                        <BlurView intensity={16} style={{
                            padding: 8,
                            margin: props.margin,
                            alignSelf: props.alignment,
                            borderRadius: 12,
                            overflow: 'hidden',
                            borderColor: 'rgba(59, 59, 59, 0.5)',
                            borderWidth: dim.width < 450 ? 1.6 : 3.2,
                            backgroundColor: props?.color
                        }}>
                            {props.children}
                        </BlurView>
                    </Animated.View>
                </Pressable>
            }
            {
                supportsGlass && props.variant === "toolbar" &&
                <Pressable disabled={props.disabled} onLongPress={() => onLongPress.start()} onPressIn={() => onPressIn.start()} onPressOut={() => onPressOut.start()} onPress={props.onPress}>
                    <Animated.View style={{
                        transform: [{ scale: scale }],
                    }}>
                        <GlassView style={{
                            padding: 8,
                            margin: props.margin,
                            alignSelf: props.alignment,
                            borderRadius: 999,
                            backgroundColor: props?.color
                        }} glassEffectStyle={props.disabled ? "clear" : "regular"}>
                            {props.children}
                        </GlassView>
                    </Animated.View >
                </Pressable >
            }
            {
                !supportsGlass && props.variant === "toolbar" &&
                <Pressable disabled={props.disabled} onLongPress={() => onLongPress.start()} onPressIn={() => onPressIn.start()} onPressOut={() => onPressOut.start()} onPress={props.onPress}>
                    <Animated.View style={{
                        transform: [{ scale: scale }],
                    }}>
                        <BlurView style={{
                            padding: 8,
                            margin: props.margin,
                            alignSelf: props.alignment,
                            borderRadius: 999,
                            overflow: 'hidden',
                            borderColor: 'rgba(59, 59, 59, 0.5)',
                            borderWidth: dim.width < 450 ? 1.6 : 3.2,
                            backgroundColor: props?.color
                        }} intensity={16}>
                            {props.children}
                        </BlurView>
                    </Animated.View>
                </Pressable>
            }
        </>
    )
}