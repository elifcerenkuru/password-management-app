import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppStackParamList } from "./types";

import HomeScreen from "../../features/items/screens/HomeScreen";
import AddItemScreen from "../../features/items/screens/AddItemScreen";
import EditItemScreen from "../../features/items/screens/EditItemScreen";
import TagsScreen from "../../features/tags/screens/TagsScreen";

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddItem"
        component={AddItemScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditItem"
        component={EditItemScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Tags"
        component={TagsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
