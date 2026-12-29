import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as React from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

// Number of stack navigators nested inside the tab navigator
const NESTED_STACKS = 5;

const Tab = createBottomTabNavigator();

function Home({ navigation }: any) {
  return (
    <View style={styles.content}>
      <Text testID="deepest-text">Deepest screen</Text>
      <TextInput testID="input" placeholder="Input" style={styles.input} />
      <Button title="Go to details" onPress={() => navigation.navigate('Details')} />
    </View>
  );
}

function Details() {
  return (
    <View style={styles.content}>
      <Text>Details</Text>
      <TextInput autoFocus placeholder="Focused on mount" style={styles.input} />
    </View>
  );
}

const createNested = (level: number): React.ComponentType<any> => {
  const Stack = createStackNavigator();
  const Child = level > 1 ? createNested(level - 1) : Home;

  return () => (
    <Stack.Navigator screenOptions={{ headerShown: level === 1 }}>
      <Stack.Screen name={level === 1 ? 'Home' : `Level${level - 1}`} component={Child} />
      {level === 1 ? <Stack.Screen name="Details" component={Details} /> : null}
    </Stack.Navigator>
  );
};

const Nested = createNested(NESTED_STACKS);

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Tab" component={Nested} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, padding: 16, gap: 16 },
  input: { borderWidth: 1, padding: 12 },
});
