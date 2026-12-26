import { Animated, Dimensions, Easing, View, type ViewStyle } from "react-native";
import { useEffect, useRef, useState } from "react";
import { Header } from "./RichText";

const dim = Dimensions.get("window");

export function BouncyView(props: {
    children?: React.JSX.Element;
}) {
    const animatedY = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const bounceAnim = Animated.timing(animatedY, {
            toValue: dim.width < 450 ? -6 : -8,
            easing: Easing.inOut(Easing.quad),
            duration: 600,
            useNativeDriver: true,
        });

        const dropAnim = Animated.timing(animatedY, {
            toValue: 0,
            easing: Easing.inOut(Easing.quad),
            duration: 600,
            useNativeDriver: true,
        });
        const animLoop = Animated.loop(
            Animated.sequence([
                bounceAnim,
                dropAnim
            ]),
        );

        animLoop.start();

        return () => {
            animLoop.stop();
        };
    }, []);
    return (
        <Animated.View style={{
            transform: [{ translateY: animatedY }]
        }}>
            {props.children}
        </Animated.View>
    )
}

export function TypewriterEffect({ text, speed = 80, margin, alignment, color, cursorColor }: {
    text: string;
    speed?: number;
    margin?: number;
    alignment?: ViewStyle['alignSelf'];
    color?: string;
    cursorColor: string;
}) {
    const [displayedText, setDisplayedText] = useState<string>("");
    const indexRef = useRef(0);
    const timerRef = useRef<ReturnType<typeof setInterval>>(null);
    const scale = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        setDisplayedText("");
        indexRef.current = 0;

        timerRef.current = setInterval(() => {
            if (indexRef.current >= text.length) {
                if (timerRef.current) clearInterval(timerRef.current);
                return;
            }

            const nextChar = text[indexRef.current];
            indexRef.current += 1;

            setDisplayedText(prev => prev + nextChar);
        }, speed);

        return () => {
            if (!timerRef.current) return;
            clearInterval(timerRef.current);
        };
    }, [text, speed]);

    useEffect(() => {
        const interval = setInterval(() => {
            Animated.loop(
                Animated.sequence([
                    Animated.spring(scale, {
                        toValue: 1,
                        useNativeDriver: true
                    }),
                    Animated.spring(scale, {
                        toValue: 0,
                        useNativeDriver: true
                    }),
                ])
            ).start();
        }, 120);

        return () => clearInterval(interval);
    }, []);

    return (
        <View style={{
            flexDirection: "row",
            gap: 8,
            margin,
            alignSelf: alignment
        }}>
            <Header margin={0} color={color}>{displayedText}</Header>
            <Animated.View style={{
                width: 24,
                height: 24,
                borderRadius: 999,
                backgroundColor: cursorColor,
                transform: [{ scale }]
            }} />
        </View>
    );
}