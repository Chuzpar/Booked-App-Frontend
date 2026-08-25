import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StoreScreen from "../screens/user/StoreScreen";
import LibraryScreen from "../screens/user/LibraryScreen";
import BookDetailsScreen from "../screens/user/BookDetailsScreen";
import PurchaseCartScreen from "../screens/user/PurchaseCartScreen";
import { colors, fonts } from "../constants/theme";

const Tab = createBottomTabNavigator();
const StoreStack = createNativeStackNavigator();
const LibraryStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();

function StoreStackScreen() {
  return (
    <StoreStack.Navigator screenOptions={{ headerShown: false }}>
      <StoreStack.Screen name="StoreHome" component={StoreScreen} />
      <StoreStack.Screen name="BookDetails" component={BookDetailsScreen} />
    </StoreStack.Navigator>
  );
}

function LibraryStackScreen() {
  return (
    <LibraryStack.Navigator screenOptions={{ headerShown: false }}>
      <LibraryStack.Screen name="LibraryHome" component={LibraryScreen} />
      <LibraryStack.Screen name="BookDetails" component={BookDetailsScreen} />
    </LibraryStack.Navigator>
  );
}

function CartStackScreen() {
    return (
        <CartStack.Navigator screenOptions={{ headerShown:false}}>
        <CartStack.Screen name="PurchaseCart" component={PurchaseCartScreen}/>
        </CartStack.Navigator>
    )
}

export default function UserNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.navy },
      }}
    >
      <Tab.Screen name="Store" component={StoreStackScreen} />
      <Tab.Screen name="Library" component={LibraryStackScreen} />
      <Tab.Screen name="Cart" component={CartStackScreen}/>
    </Tab.Navigator>
  );
}