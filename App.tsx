import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import { store } from "./src/app/store/store";
import AppShell from "./src/app/AppShell";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <AppShell />
      </Provider>
    </GestureHandlerRootView>
  );
}
