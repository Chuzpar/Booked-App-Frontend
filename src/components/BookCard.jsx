import { Pressable, Image, Text, View, StyleSheet } from "react-native";
import { colors, fonts, spacing, radii } from "../constants/theme";
import { formatPrice } from "../utils/formatPrice";


export default function BookCard({ book, onPress }) {
  const showLending = book.is_lendable && !book.is_purchasable;

  return (
    <Pressable style={styles.card} onPress={() => onPress?.(book)}>
      {book.cover_image_url ? (
        <Image
          source={{ uri: book.cover_image_url }}
          style={styles.cover}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.coverFallback}>
          <Text style={styles.coverFallbackText} numberOfLines={3}>
            {book.title}
          </Text>
        </View>
      )}

      <Text style={styles.title} numberOfLines={2}>
        {book.title}
      </Text>
      <Text style={styles.author} numberOfLines={1}>
        {book.author}
      </Text>

      {showLending ? (
        <View style={styles.lendingBadge}>
          <Text style={styles.lendingText}>
            {book.lending_status === "available" ? "Available to borrow" : "Currently lent out"}
          </Text>
        </View>
      ) : (
        <Text style={styles.price}>{formatPrice(book.price)}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cover: {
    width: "100%",
    height: 180,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
    marginBottom: spacing.xs,
  },
  coverFallback: {
    width: "100%",
    height: 180,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
    marginBottom: spacing.xs,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.sm,
  },
  coverFallbackText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.navy,
    textAlign: "center",
  },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textDark,
  },
  author: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  price: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.navy,
  },
  lendingBadge: {
    backgroundColor: colors.cream,
    borderRadius: radii.sm,
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
    alignSelf: "flex-start",
  },
  lendingText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.gold,
  },
});