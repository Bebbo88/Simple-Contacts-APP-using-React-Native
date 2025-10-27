import { View, Text } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import routes from "../routes/routes";
import Home from "../screens/Home";
import UserDetails from "../screens/UserDetails";

const Stack = createNativeStackNavigator();
export default function DynamicStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={routes.home} component={Home} />
      <Stack.Screen name={routes.userDetails} component={UserDetails} />
    </Stack.Navigator>
  );
}
