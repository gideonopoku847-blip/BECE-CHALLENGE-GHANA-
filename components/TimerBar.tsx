import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  duration: number;
  onExpire: () => void;
  running: boolean;
}

export function TimerBar({ duration, onExpire, running }: Props) {
  const colors = useColors();
  const [seconds, setSeconds] = useState(duration);
  const anim = useRef(new Animated.Value(1)).current;
  const expired = useRef(false);

  useEffect(() => {
    expired.current = false;
    setSeconds(duration);
    anim.setValue(1);
  }, [duration]);

  useEffect(() => {
    if (!running) return;
    const animation = Animated.timing(anim, {
      toValue: 0,
      duration: duration * 1000,
      useNativeDriver: false,
    });
    animation.start();

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (!expired.current) {
            expired.current = true;
            onExpire();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      animation.stop();
    };
  }, [running, duration]);

  const percent = seconds / duration;
  const barColor = percent > 0.5 ? colors.ghanaGreen : percent > 0.25 ? colors.ghanaGold : colors.ghanaRed;

  const width = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <View style={[styles.track, { backgroundColor: colors.border }]}>
        <Animated.View style={[styles.bar, { width, backgroundColor: barColor }]} />
      </View>
      <Text style={[styles.time, { color: barColor }]}>{seconds}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  track: { flex: 1, height: 8, borderRadius: 4, overflow: "hidden" },
  bar: { height: "100%", borderRadius: 4 },
  time: { fontSize: 14, fontFamily: "Inter_700Bold", width: 34, textAlign: "right" },
});
