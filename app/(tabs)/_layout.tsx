import { MaterialIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import { colors } from "../../constants/colors";
import AddTransactions from './add-transactions';
import index from "./index";
import SplashScreen from "./splash";
import Summary from './summary';

const Tab = createBottomTabNavigator();

export default function TabsLayout() {
  return (
    <Tab.Navigator initialRouteName="Splash"
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.baseColoursWhite ,
        headerTitleAlign: 'center',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondary, 
        tabBarStyle: { 
          height: 60, 
          paddingTop: 5,          
          backgroundColor: colors.background 
        },                        

      }}>
      <Tab.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Tab.Screen 
        name="index" component={index} 
        options={{ 
          title: 'Transações', 
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="attach-money" size={28} color={color} />
        )}} />
      <Tab.Screen 
        name="add-transactions" component={AddTransactions} 
        options={{ 
          title: 'Adicionar Transação',
          tabBarLabel: "",
          tabBarIcon: ( ) => (
            <View style={styles.addButton}>
              <MaterialIcons name="add" size={40} color={colors.baseColoursWhite} />
            </View>
          )
        }} />
      <Tab.Screen 
        name="summary" component={Summary} 
        options={{ 
          title: 'Resumo',
          tabBarIcon: ({ color }) => (
              <MaterialIcons name="pie-chart" size={28} color={color} />
        )}} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  addButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center', 
    height: 64,  
    width: 64, 
    borderRadius: 32, 
    backgroundColor: colors.primary,
  }
})