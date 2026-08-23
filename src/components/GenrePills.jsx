import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { colors, fonts, spacing, radii } from "../constants/theme";

export default function GenrePills({ genres, selected, onSelect }) {
  const options = [{ id: "all", name: "All" }, ...genres];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((genre) => {
        const isActive =
          (selected === null && genre.id === "all") || selected === genre.name;
        return (
          <Pressable
            key={genre.id}
            style={[styles.pill, isActive && styles.pillActive]}
            onPress={() => onSelect(genre.id === "all" ? null : genre.name)}
          >
            <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
              {genre.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  pill: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    backgroundColor: colors.white,
  },
  pillActive: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  pillText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textDark,
  },
  pillTextActive: {
    color: colors.white,
  },
});