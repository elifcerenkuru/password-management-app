import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAppSelector } from "../store/hooks";
import PinScreen from "../../features/auth/screens/PinScreen";
import AppStack from "./AppStack";

type RootStackParamList = {
  Pin: undefined;
  AppStack: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isUnlocked = useAppSelector((state) => state.auth.isUnlocked);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isUnlocked ? (
          <RootStack.Screen name="AppStack" component={AppStack} />
        ) : (
          <RootStack.Screen name="Pin" component={PinScreen} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
