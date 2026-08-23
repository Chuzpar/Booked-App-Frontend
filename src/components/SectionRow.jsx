import { View, Text, FlatList, StyleSheet } from "react-native";
import BookCard from "./BookCard";
import { colors, fonts, spacing } from "../constants/theme";

export default function SectionRow({ title, books, onSelectBook }) {
  if (!books || books.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <FlatList
        data={books}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(book) => book.id}
        contentContainerStyle={styles.row}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={onSelectBook} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.navy,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    paddingHorizontal: spacing.md,
  },
});