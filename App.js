import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TrailsListScreen from "./screens/trails_screens";
import TrailDetailsScreen from "./screens/trail_details";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Trails" component={TrailsListScreen} />
        <Stack.Screen name="TrailDetails" component={TrailDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
