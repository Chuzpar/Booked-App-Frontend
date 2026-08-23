import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, fonts, spacing, radii } from "../constants/theme";
import { formatPrice } from "../utils/formatPrice";

export default function HeroBanner({ book, onPress }) {
  if (!book) return null;

  return (
    <Pressable style={styles.banner} onPress={() => onPress?.(book)}>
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

      <View style={styles.info}>
        <Text style={styles.label}>Featured Artifact</Text>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <Text style={styles.price}>{formatPrice(book.price)}</Text>
        <Pressable style={styles.buyButton} onPress={() => onPress?.(book)}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    backgroundColor: colors.navy,
    borderRadius: radii.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    padding: spacing.md,
    alignItems: "center",
  },
  cover: {
    width: 80,
    height: 110,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
  },
  coverFallback: {
    width: 80,
    height: 110,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xs,
  },
  coverFallbackText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.navy,
    textAlign: "center",
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.gold,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.white,
    marginBottom: 4,
  },
  author: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.border,
    marginBottom: spacing.sm,
  },
  price: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.white,
  },
  buyButton: {
    marginTop: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.sm,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    alignSelf: "flex-start",
  },
  buyButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.navy,
  },
});

