import { Pressable, StyleSheet, Text, View } from "react-native";

type PokemonControlsProps = {
  index: number;
  total: number;
  canGoBack: boolean;
  canGoForward: boolean;
  disabled: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export default function PokemonControls({
  index,
  total,
  canGoBack,
  canGoForward,
  disabled,
  onPrevious,
  onNext,
}: PokemonControlsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.dots}>
        {Array.from({ length: total }).map((_, dotIndex) => (
          <View
            key={dotIndex}
            style={[styles.dot, dotIndex === index && styles.dotActive]}
          />
        ))}
      </View>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            !canGoBack && styles.buttonDisabled,
            pressed && canGoBack && !disabled && styles.buttonPressed,
          ]}
          onPress={onPrevious}
          disabled={!canGoBack || disabled}
          hitSlop={8}
        >
          <Text style={styles.buttonText}>← Prev</Text>
        </Pressable>

        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {total > 0 ? `${index + 1} / ${total}` : "--"}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            !canGoForward && styles.buttonDisabled,
            pressed && canGoForward && !disabled && styles.buttonPressed,
          ]}
          onPress={onNext}
          disabled={!canGoForward || disabled}
          hitSlop={8}
        >
          <Text style={styles.buttonText}>Next →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    paddingTop: 6,
    paddingHorizontal: 24,
    backgroundColor: "#FFF7E6",
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#FFBE0B", // bright yellow base
    opacity: 0.4,
    borderWidth: 2,
    borderColor: "#000",
  },

  dotActive: {
    width: 28,
    backgroundColor: "#FF006E", // neon pink active
    opacity: 1,
    borderColor: "#000",
  },

  buttons: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 12,
  },

  button: {
    flex: 1,
    minHeight: 52,
    backgroundColor: "#3A0CA3", // bold purple
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  buttonDisabled: {
    opacity: 0.3,
  },

  buttonPressed: {
    backgroundColor: "#7209B7", // brighter purple on press
    transform: [{ scale: 0.97 }],
  },

  buttonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  counter: {
    minWidth: 80,
    minHeight: 52,
    backgroundColor: "#FFBE0B", // yellow center counter
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  counterText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "900",
  },
});