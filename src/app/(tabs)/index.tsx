import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  background: "#FFFFFF",
  surface: "#F8FAFC",
  text: "#1E293B",
  secondaryText: "#64748B",
  border: "#E2E8F0",
  rock: "#EF4444",
  paper: "#0D9488",
  scissors: "#D97706",
  vs: "#6366F1",
  win: "#0D9488",
  draw: "#D97706",
  loss: "#EF4444",
};

const CHOICES = [
  { name: "Rock", emoji: "✊", color: COLORS.rock },
  { name: "Paper", emoji: "✋", color: COLORS.paper },
  { name: "Scissors", emoji: "✌️", color: COLORS.scissors },
];

export default function PlayScreen() {
  const [userChoice, setUserChoice] = useState<(typeof CHOICES)[number] | null>(null);
  const [computerChoice, setComputerChoice] = useState<(typeof CHOICES)[number] | null>(null);
  const [result, setResult] = useState("Make your move!");
  const [resultColor, setResultColor] = useState(COLORS.text);
  const [score, setScore] = useState({ wins: 0, draws: 0, losses: 0 });

  const playGame = (choice: (typeof CHOICES)[number]) => {
    const randomNum = Math.floor(Math.random() * 3);
    const compChoice = CHOICES[randomNum];

    setUserChoice(choice);
    setComputerChoice(compChoice);

    if (choice.name === compChoice.name) {
      setResult("It's a draw!🤝");
      setResultColor(COLORS.draw);
      setScore((prev) => ({...prev,draws: prev.draws + 1,}));
    } else if (
      (choice.name === "Rock" && compChoice.name === "Scissors") ||
      (choice.name === "Paper" && compChoice.name === "Rock") ||
      (choice.name === "Scissors" && compChoice.name === "Paper")
    ) {
      setResult("You win!🎉");
      setResultColor(COLORS.win);
      setScore((prev) => ({...prev,wins: prev.wins + 1,}));
    } else {
      setResult("Computer wins!😢");
      setResultColor(COLORS.loss);
      setScore((prev) => ({...prev,losses: prev.losses + 1,}));
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("Make your move!");
    setResultColor(COLORS.text);
    setScore({ wins: 0, draws: 0, losses: 0 });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>RPS Showdown</Text>
      <Text style={styles.subtitle}>Rock · Paper · Scissors</Text>

      <View style={styles.scoreboard}>
        <View style={styles.scoreColumn} >
        <Text style={styles.scoreLabel} > WINS </Text>
          <Text style={[styles.scoreValue, { color: COLORS.win }]}>{score.wins}</Text>
        </View>

        <View style={styles.scoreDivider} /> 

        <View style={styles.scoreColumn} >
          <Text style={styles.scoreLabel} > DRAWS </Text>
          <Text style={[styles.scoreValue, { color: COLORS.draw }]}>{score.draws}</Text>
        </View>

        <View style={styles.scoreDivider} />

        <View style={styles.scoreColumn} >
          <Text style={styles.scoreLabel} > LOSSES </Text>
          <Text style={[styles.scoreValue, { color: COLORS.loss }]}>{score.losses}</Text>
        </View>
      </View>

      <View style={styles.playerSection}>
        <Text style={styles.playerTitle}> YOU </Text>
        <View style={[
          styles.emojiCircle,
          userChoice && { borderColor: userChoice.color, backgroundColor: "${userChoice.color}15" }
        ]}>
          <Text style={styles.emojiText}>{userChoice ? userChoice.emoji : "❓"}</Text>
        </View>
      </View>

      <View style={styles.vsBadge}>
        <Text style={styles.vsText}>VS</Text>
      </View>
        
      <View style={styles.playerSection}>
        <Text style={styles.playerTitle}> COMPUTER </Text>
        <View style={[
          styles.emojiCircle,
          computerChoice && { borderColor: computerChoice.color, backgroundColor: "${computerChoice.color}15" }
        ]}>
            <Text style={styles.emojiText}>{computerChoice ? computerChoice.emoji : "❓"}</Text>
          </View>
        </View>

      <View style={[styles.resultContainer, { borderColor: "${resultColor}55" }]}>
        <Text style={[styles.resultText, { color: resultColor }]}>{result}</Text>
      </View>

      <Text style={styles.instruction}>Choose your weapon</Text>

      <View style={styles.buttonContainer}>
        {CHOICES.map((choice) => (
          <TouchableOpacity
            key={choice.name}
            style={[styles.button, { borderBottomColor: choice.color }]}
            activeOpacity={0.75}
            onPress={() => playGame(choice)}>

            <Text style={styles.buttonEmoji}>{choice.emoji}</Text>
            <Text style={styles.buttonText}>{choice.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  header: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  subtitle: {
    color: COLORS.secondaryText,
    fontSize: 14,
    marginTop: 5,
    marginBottom: 25,
  },
  scoreboard: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 18,
    paddingVertical: 18,
    width: "100%",
  },
  scoreColumn: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  scoreLabel: {
    color: COLORS.secondaryText,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 6,
  },
  scoreValue: {
    fontSize: 26,
    fontWeight: "900",
  },
  scoreDivider: {
    backgroundColor: COLORS.border,
    height: 38,
    width: 1,
  },
  arena: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 10,
    paddingHorizontal: 15,
    paddingVertical: 25,
    width: "100%",
  },
  playerSection: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  playerTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 12,
  },
  emojiCircle: {
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderRadius: 39,
    borderWidth: 2,
    height: 78,
    justifyContent: "center",
    width: 78,
  },
  emojiText: {
    fontSize: 36,
  },
  vsBadge: {
    backgroundColor: COLORS.vs,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },
  vsText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  resultContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 17,
    width: "100%",
  },
  resultText: {
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },
  instruction: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 10,
    textTransform: "uppercase",
  },
  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    gap: 10,
  },
  button: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderBottomWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    paddingVertical: 18,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
});
