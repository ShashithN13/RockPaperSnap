import { ScrollView, StyleSheet, Text, View } from "react-native";

const COLORS = {
  background: "#FFFFFF",
  surface: "#F8FAFC",
  text: "#1E293B",
  secondaryText: "#64748B",
  border: "#E2E8F0",
  rock: "#EF4444",
  paper: "#0D9488",
  scissors: "#D97706",
};

export default function RulesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Game Rules📜</Text>

      <View style={styles.card}>
        <Text style={styles.ruleText}>
          ✊<Text style={[styles.bold, { color: COLORS.rock }]}>Rock</Text> crushes Scissors
        </Text>
        
        <Text style={styles.ruleText}>
          ✌️<Text style={[styles.bold, { color: COLORS.scissors }]}>Scissors</Text> cuts Paper
        </Text>

        <Text style={styles.ruleText}>
          ✋<Text style={[styles.bold, { color: COLORS.paper }]}>Paper</Text> covers Rock
        </Text>
      </View>

        <Text style={styles.description}>
          Select one of the three weapons from the main play arena. The Computer will randomly select its
          weapon, and the winner is decided based on the classic rules above.
          {"\n\n"}First to conquer the arena wins! 🏆
        </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 25,
    alignItems: "center",
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 30,
    width: "100%",
    padding: 25,
  },
  ruleText: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "600",
    marginVertical: 12,
  },
  bold: {
    fontWeight: "900",
  },
  description: {
    color: COLORS.secondaryText,
    fontSize: 16,
    lineHeight: 26,
    textAlign: "center",
    paddingHorizontal: 10,
  },
});
