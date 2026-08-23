import { useEffect, useState, useCallback } from "react";
import {
  View,
  FlatList,
  TextInput,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, fetchGenres } from "../../store/booksSlice";
import GenrePills from "../../components/GenrePills";
import LendingRow from "../../components/LendingRow";
import { colors, fonts, spacing } from "../../constants/theme";

export default function LibraryScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, genres, status, error } = useSelector((state) => state.books);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState(null);

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchBooks({ section: "library", q: query, genre }));
  }, [dispatch, query, genre]);

  // tapping "Details" on a book takes you to the detail screen
  const handleDetails = useCallback(
    (book) => {
      navigation.navigate("BookDetails", { bookId: book.id });
    },
    [navigation]
  );

  // tapping "Borrow" - just logging for now, real borrow flow is separate future work
  const handleBorrow = useCallback((book) => {
    console.log("Borrow requested for", book.id);
  }, []);

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Library</Text>

      <TextInput
        style={styles.search}
        placeholder="Search title, author, or genre"
        placeholderTextColor={colors.textMuted}
        value={query}
        onChangeText={setQuery}
      />

      <GenrePills genres={genres} selected={genre} onSelect={setGenre} />

      {status === "loading" && (
        <ActivityIndicator style={styles.loader} color={colors.navy} />
      )}

      {status === "failed" && (
        <Text style={styles.errorText}>{error || "Something went wrong."}</Text>
      )}

      {status === "succeeded" && items.length === 0 && (
        <Text style={styles.emptyText}>No books available to borrow.</Text>
      )}

      <FlatList
        data={items}
        keyExtractor={(book) => book.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <LendingRow book={item} onBorrow={handleBorrow} onDetails={handleDetails} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingTop: spacing.lg,
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.navy,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  search: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: fonts.body,
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  list: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  loader: {
    marginTop: spacing.lg,
  },
  errorText: {
    fontFamily: fonts.body,
    color: colors.danger,
    textAlign: "center",
    marginTop: spacing.lg,
  },
  emptyText: {
    fontFamily: fonts.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.lg,
  },
});