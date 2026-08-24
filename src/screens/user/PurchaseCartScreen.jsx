import { useState, useMemo } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import CartItemRow from "../../components/CartItemRow";
import { colors, fonts, spacing, radii } from "../../constants/theme";
import { formatPrice } from "../../utils/formatPrice";

// Temporary local mock data — real cart state will come from Redux once
// "Add to Cart" (task 3) and its backend support are built. This lets us
// build and test the screen's UI and interactions independently for now.
const MOCK_CART = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 12.99,
    quantity: 1,
    cover_image_url: null,
  },
  {
    id: "2",
    title: "Dracula",
    author: "Bram Stoker",
    price: 13.25,
    quantity: 2,
    cover_image_url: null,
  },
];

export default function PurchaseCartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState(MOCK_CART);

  const increaseQuantity = (item) => {
    setCartItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
    );
  };

  const decreaseQuantity = (item) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (item) => {
    setCartItems((prev) => prev.filter((i) => i.id !== item.id));
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0),
    [cartItems]
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Purchase Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <CartItemRow
              item={item}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeItem}
            />
          )}
        />
      )}

      {cartItems.length > 0 && (
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{formatPrice(subtotal)}</Text>
          </View>
          <Pressable
            style={styles.checkoutButton}
            onPress={() => navigation.navigate("ReviewOrder")}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </Pressable>
        </View>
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
  list: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  emptyText: {
    fontFamily: fonts.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.lg,
  },
  summary: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMuted,
  },
  summaryValue: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    color: colors.navy,
  },
  checkoutButton: {
    backgroundColor: colors.navy,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    alignItems: "center",
  },
  checkoutButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.white,
  },
});