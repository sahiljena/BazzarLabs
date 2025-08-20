import { lightColors, Text } from "@rneui/themed";
import React, { useEffect, useState } from "react";
import Animated, {
  LightSpeedInLeft,
  LightSpeedOutRight,
} from "react-native-reanimated";

export const LogoText = () => {
  const [currentType, setCurrentType] = useState<"logo" | "slogan">("logo");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false); // Trigger exit animation
      setTimeout(() => {
        setCurrentType((prev) => (prev === "logo" ? "slogan" : "logo"));
        setVisible(true); // Trigger enter animation
      }, 0); // Wait for exit animation to finish (1000ms)
    }, 5000); // Change every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <Animated.View style={{ alignItems: "center", height: 24 }}>
      {visible && (
        <Animated.View
          key={currentType}
          entering={LightSpeedInLeft.duration(1000)}
          exiting={LightSpeedOutRight.duration(1000)}
        >
          {currentType === "logo" ? (
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>
              bazzar
              <Text
                style={{
                  color: lightColors.primary,
                  fontStyle: "italic",
                  fontSize: 23,
                }}
              >
                Lab
              </Text>
            </Text>
          ) : (
            <Text
              style={{ fontSize: 15, fontWeight: "bold", fontStyle: "italic" }}
            >
              Experiment.{" "}
              <Text
                style={{
                  color: lightColors.primary,
                  fontStyle: "italic",
                  fontSize: 15,
                }}
              >
                Learn.{" "}
              </Text>
              Grow.
            </Text>
          )}
        </Animated.View>
      )}
    </Animated.View>
  );
};
