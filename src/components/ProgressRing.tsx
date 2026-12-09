import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated,{ useAnimatedProps, useSharedValue, withTiming,} from "react-native-reanimated";
import { useEffect } from "react";

interface ProgressRingProps{
    tasks:number,
    completed:number,
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function ProgressRing({tasks,completed}:ProgressRingProps){

    const progress =tasks > 0 ? Math.min(100, Math.max(0, (completed / tasks) * 100)) : 0;
    const circumference = 2 * Math.PI * 30;
    const animatedProgress = useSharedValue(progress);

    useEffect(() => {
        animatedProgress.value = withTiming(progress, { duration: 500 });
    }, [progress, animatedProgress]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset:
            circumference * (1 - animatedProgress.value / 100),
        }));


        return(
            <View className="h-[72px] w-[72px] items-center justify-center">
                <Svg width={72} height={72} viewBox="0 0 72 72">
                    <Circle
                        cx={36}
                        cy={36}
                        r={30}
                        fill="none"
                        stroke="#27272a"
                        strokeWidth={6}
                    />
                    <AnimatedCircle
                        cx={36}
                        cy={36}
                        r={30}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth={6}
                        strokeDasharray={circumference}
                        animatedProps={animatedProps}
                        strokeLinecap="round"
                        transform="rotate(-90 36 36)"
                    />
                </Svg>
                <View className="absolute inset-0 items-center justify-center">
                    <Text className="text-emerald-500 text-xl font-medium">
                        {Math.round(progress)}%
                    </Text>
                </View>
            </View>
        );
}