import { useEffect, useState, useCallback, useMemo } from "react";
import {
  View,
  FlatList,
  TextInput,
  Text,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, fetchGenres } from "../../store/booksSlice";
import BookCard from "../../components/BookCard";
import GenrePills from "../../components/GenrePills";
import HeroBanner from "../../components/HeroBanner";
import SectionRow from "../../components/SectionRow";
import { colors, fonts, spacing } from "../../constants/theme";

export default function StoreScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, genres, status, error } = useSelector((state) => state.books);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState(null);

  const isBrowsing = query.trim() === "" && genre === null;

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchBooks({ section: "store", q: query, genre }));
  }, [dispatch, query, genre]);

  const handleSelectBook = useCallback(
    (book) => {
      navigation.navigate("BookDetails", { bookId: book.id });
    },
    [navigation]
  );

  const hero = items[0];
  const newArrivals = useMemo(() => items.slice(1, 5), [items]);
  const popular = useMemo(() => {
    const usedIds = new Set([hero?.id, ...newArrivals.map((b) => b.id)]);
    return items.filter((b) => !usedIds.has(b.id)).slice(0, 5);

  }
  
, [items, hero, newArrivals]);
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Store</Text>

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
        <Text style={styles.emptyText}>No books found.</Text>
      )}

      {status === "succeeded" && items.length > 0 && isBrowsing && (
        <ScrollView contentContainerStyle={styles.browseContent}>
          <HeroBanner book={hero} onPress={handleSelectBook} />
          <SectionRow
            title="New Arrivals"
            books={newArrivals}
            onSelectBook={handleSelectBook}
          />
          <SectionRow
            title="Popular in Community"
            books={popular}
            onSelectBook={handleSelectBook}
          />
        </ScrollView>
      )}

      {status === "succeeded" && items.length > 0 && !isBrowsing && (
        <FlatList
          data={items}
          keyExtractor={(book) => book.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <BookCard book={item} onPress={handleSelectBook} />
          )}
        />
      )}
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
  browseContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  grid: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: spacing.sm,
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