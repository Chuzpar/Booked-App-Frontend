import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, fonts, spacing, radii } from "../constants/theme";

// shows one book as a row in the Library screen
// book = the book data, onBorrow/onDetails = what happens when you tap the buttons
export default function LendingRow({ book, onBorrow, onDetails }) {
  // true if the book can be borrowed right now
  const isAvailable = book.lending_status === "available";

  return (
    <View style={styles.row}>
      {/* show the cover if we have one, otherwise just show the title in a box */}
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
        {/* the badge + due date/loan length row */}
        <View style={styles.statusRow}>
          <View
            style={[
              styles.badge,
              isAvailable ? styles.badgeAvailable : styles.badgeLentOut,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                isAvailable ? styles.badgeTextAvailable : styles.badgeTextLentOut,
              ]}
            >
              {isAvailable ? "Available" : "Lent Out"}
            </Text>
          </View>

          {/* available books show how many days you can borrow it, lent out books show when it's due back */}
          <Text style={styles.meta}>
            {isAvailable
              ? `${book.loan_period_days || 14} Days Borrow`
              : book.current_due_at
              ? `Due ${new Date(book.current_due_at).toLocaleDateString()}`
              : ""}
          </Text>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>

        {/* buttons row - borrow only works if the book is actually available */}
        <View style={styles.actions}>
          <Pressable
            style={[
              styles.button,
              styles.borrowButton,
              !isAvailable && styles.buttonDisabled,
            ]}
            onPress={() => isAvailable && onBorrow?.(book)}
            disabled={!isAvailable}
          >
            <Text style={styles.borrowButtonText}>Borrow</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.detailsButton]}
            onPress={() => onDetails?.(book)}
          >
            <Text style={styles.detailsButtonText}>Details</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

// styling - just colors/spacing from our theme file so it matches the rest of the app
const styles = StyleSheet.create({
  row: {
    flexDirection: "row", // cover image and text sit side by side
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  cover: {
    width: 70,
    height: 95,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
  },
  coverFallback: {
    width: 70,
    height: 95,
    borderRadius: radii.sm,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xs,
  },
  coverFallbackText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 10,
    color: colors.navy,
    textAlign: "center",
  },
  info: {
    flex: 1, // takes up the rest of the row's width
    marginLeft: spacing.md,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // badge on the left, text on the right
    marginBottom: spacing.xs,
  },
  badge: {
    borderRadius: radii.sm,
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
  },
  badgeAvailable: {
    backgroundColor: "#e3f5e9", // light green
  },
  badgeLentOut: {
    backgroundColor: colors.cream,
  },
  badgeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
  },
  badgeTextAvailable: {
    color: "#1e8a4c",
  },
  badgeTextLentOut: {
    color: colors.gold,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textMuted,
  },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.textDark,
  },
  author: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  actions: {
    flexDirection: "row", // buttons next to each other
  },
  button: {
    borderRadius: radii.sm,
    paddingVertical: 6,
    paddingHorizontal: spacing.sm,
    marginRight: spacing.xs,
  },
  borrowButton: {
    backgroundColor: colors.navy,
  },
  buttonDisabled: {
    backgroundColor: colors.border, // greyed out when you can't borrow it
  },
  borrowButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.white,
  },
  detailsButton: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  detailsButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textDark,
  },
});