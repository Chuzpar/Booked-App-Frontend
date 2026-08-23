import { View, Text, StyleSheet } from "react-native";
import { colors, fonts, spacing } from "../../constants/theme";

export default function BookDetailsScreen({ route }) {
  const { bookId } = route.params || {};

  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Book Details (coming soon)</Text>
      <Text style={styles.id}>ID: {bookId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.navy,
  },
  id: {
    fontFamily: fonts.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
});