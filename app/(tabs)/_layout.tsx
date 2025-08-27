import { Ionicons } from "@expo/vector-icons";
import { type BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { Tabs, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
    Animated,
    Modal,
    Pressable,
    StyleProp,
    Text,
    TouchableOpacity,
    View,
    ViewStyle
} from 'react-native';


export default function Layout() {
    const router = useRouter();
    const isloggedin = true;
    const [isloginmodal, setIsloginModalOpen] = useState(false);
    const AnimatedTabbarButton = ({
        children,
        onPress,
        style,
        ...restProps
    }: BottomTabBarButtonProps & { style? : StyleProp<ViewStyle> }) => {
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handlePressIn =() => {
        Animated.sequence([
            Animated.spring(scaleValue, {
                toValue: 1.2,
                useNativeDriver: true,
                speed: 300
            }),
            Animated.spring(scaleValue, {
                toValue: 1,
                useNativeDriver: true,
                speed: 300,
            })
        ]).start();
    } 
    const handlePressOut  =() => {
        Animated.sequence([
        Animated.spring(scaleValue, {
            toValue: 1.2,
            useNativeDriver: true,
            speed: 300,
        }),
        Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
            speed: 300,
        })
        ])
        .start();
    };
        return (
            <Pressable
                {...restProps}
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[
                    { flex: 1, justifyContent: 'center', alignItems: 'center'},
                    style,
                ]}
                android_ripple={{ borderless: false, radius: 0 }}
                >
                    <Animated.View style={{ transform: [{ scale: scaleValue }]}}>
                        {children}
                    </Animated.View>
            </Pressable>
        );
    } 

    const openloginModal = () => {
        setIsloginModalOpen(true);
    };
    
    const closeloginModal = () => {
        setIsloginModalOpen(false);
    };
    
    return (
        <>
    <Tabs 
     screenOptions={{
        headerShown: false,
        tabBarButton: (props) => <AnimatedTabbarButton {...props} />
        // 위에 뭐가 뜨는걸 안 뜨게 만들어주는 코드
     }}
    >
    {/* 네비게이션 띄우기 위한 코드 */}
     <Tabs.Screen 
        name='(home)'
        options={{
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => (
                <Ionicons name='home' size={24} color={focused ? 'black' : 'gray'} />
            ),
        }} />
    <Tabs.Screen 
        name='search'
        options={{
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => (
                <Ionicons name='search' size={24} color={focused ? 'black' : 'gray'} />
            ),
        }} />



    <Tabs.Screen 
        name='add'
        listeners={{
            tabPress: (e) => {
                e.preventDefault();
                if (isloggedin) {
                    router.navigate("/modal");
                } else {
                    openloginModal();
                }
            },
        }}
        options={{
            
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => (
                <Ionicons name='add' size={24} color={focused ? 'black' : 'gray'} />
            ),
        }} />




        <Tabs.Screen 
        name='activity'
        options={{
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => (
                <Ionicons name='heart' size={24} color={focused ? 'black' : 'gray'} />
            ),
            
        }}
        listeners={{
            tabPress: (e) => {
                    if (!isloggedin) {
                    e.preventDefault();
                    openloginModal();
                }
            },
        }} />

        <Tabs.Screen 
        name='[username]'
        listeners={{
            tabPress: (e) => {
                
                if (!isloggedin) {
                e.preventDefault();    
                openloginModal();
                }
            },
        }}        
        options={{
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => (
                <Ionicons name='person' size={24} color={focused ? 'black' : 'gray'} />
            ),
        }}
         />        


        <Tabs.Screen 
        name='(post)/[username]/post/[postID]'
        options={{
            href: null
        }} />  
     </Tabs>,
     <Modal
        visible ={isloginmodal}
        transparent={true}
        animationType="slide"
        >
            <View
            style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: "flex-end"
            
            }}>
                
                <View style={{ backgroundColor: 'white', padding: 20 }}>
                <Text>로그인 모달</Text>
                <TouchableOpacity onPress={closeloginModal}>
                    <Ionicons name="close" size={24} color="#555" />
                </TouchableOpacity>
                </View>
            </View>
         </Modal>
        </>
    );
}

