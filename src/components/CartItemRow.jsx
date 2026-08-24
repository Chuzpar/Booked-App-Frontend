import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, fonts, spacing, radii } from "../constants/theme";
import { formatPrice } from "../utils/formatPrice";

// shows one book in the purchase cart, with quantity controls and a remove button
export default function CartItemRow({ item, onIncrease, onDecrease, onRemove }) {
  const lineTotal = Number(item.price) * item.quantity;

  return (
    <View style={styles.row}>
      {item.cover_image_url ? (
        <Image source={{ uri: item.cover_image_url }} style={styles.cover} resizeMode="cover" />
      ) : (
        <View style={styles.coverFallback}>
          <Text style={styles.coverFallbackText} numberOfLines={3}>
            {item.title}
          </Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{item.author}</Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>

        <View style={styles.quantityRow}>
          <Pressable style={styles.stepButton} onPress={() => onDecrease?.(item)}>
            <Text style={styles.stepButtonText}>−</Text>
          </Pressable>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <Pressable style={styles.stepButton} onPress={() => onIncrease?.(item)}>
            <Text style={styles.stepButtonText}>+</Text>
          </Pressable>

          <Pressable style={styles.removeButton} onPress={() => onRemove?.(item)}>
            <Text style={styles.removeButtonText}>Remove</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.lineTotal}>{formatPrice(lineTotal)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    alignItems: "flex-start",
  },
  cover: {
    width: 60,
    height: 85,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
  },
  coverFallback: {
    width: 60,
    height: 85,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xs,
  },
  coverFallbackText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 9,
    color: colors.navy,
    textAlign: "center",
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.textDark,
  },
  author: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textMuted,
  },
  price: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.navy,
    marginTop: 2,
    marginBottom: spacing.xs,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepButton: {
    width: 26,
    height: 26,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stepButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.navy,
  },
  quantityText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textDark,
    marginHorizontal: spacing.sm,
  },
  removeButton: {
    marginLeft: spacing.md,
  },
  removeButtonText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.danger,
  },
  lineTotal: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.navy,
    marginLeft: spacing.sm,
  },
});