import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaProvider } from "react-native-safe-area-context";

const TabLayout = () =>{
    return(
      <SafeAreaProvider>
        <Tabs screenOptions={{
            tabBarActiveTintColor:'#91345b',
            headerStyle:{
                backgroundColor:'#f3f3f3'
            }
        }}>
            <Tabs.Screen name="index"
                options={{
                    title:'Домашнє завдання',
                    tabBarIcon:({color})=><Ionicons name="home" size={24} color="black" />
                }}
            />
             <Tabs.Screen name="pract"
                options={{
                    title: 'Практика',
                    tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} />
                }}
            />
        </Tabs>
      </SafeAreaProvider>
    )
}


export default TabLayout;
