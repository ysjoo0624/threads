import { Redirect, useRouter } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";


export default function Login() {
  const isloggedin = false;
  const router = useRouter();

  if (isloggedin) {
    return <Redirect href="/(tabs)" />;
  }

  const handleLogin = () => {
    // TODO: 실제 로그인 검증 로직 추가
    router.replace("/(tabs)");
  };

  return (
    <>
      <View style={styles.container}>
        <Image
          source={require("../assets/images/summitlogo.png")}
          style={styles.image}
        />
        <Text style={styles.text}>Login</Text>
      </View>

      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Email or Phone number"
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
        />

        <View style={styles.loginbuttonview}>
              <TouchableOpacity style={styles.loginbutton}>
                <Text style={styles.loginbuttontext}>로그인</Text>
              </TouchableOpacity>
        </View>

        <View>
          <TouchableOpacity style={styles.kakaologinbutton}>
            <Text style={styles.loginbuttontext}>Kakao 로그인</Text>
          </TouchableOpacity>
        </View>

        <View>
          <TouchableOpacity>
            <Text style={{ color: "#a12323" }}>비밀번호 찾기</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}





const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center", // 세로 중앙
    alignItems: "center", // 가로 중앙
    backgroundColor: "black",
    gap: 15, // 컴포넌트 간 간격
  },
  text: {
    color: "gray",
    fontWeight: "bold",
    fontSize: 20,
  },
  loginbuttontext: {
    color: "black",
    fontWeight: "bold",
  },
  input: {
  height: 40,
  borderRadius: 30,
  paddingHorizontal: 20,
  width: 300,
  justifyContent: "space-around",
    backgroundColor: "#1f1f1f",
    color: "white",
  },
  loginbutton: {
  height: 40,
  borderRadius: 30,
  paddingHorizontal: 20,
  width: 300,
  justifyContent: "space-around",
    backgroundColor: "#a12323",
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 20,
  },
  kakaologinbutton: {
  height: 40,
  borderRadius: 30,
  paddingHorizontal: 20,
  width: 300,
  justifyContent: "space-around",
    backgroundColor: "rgb(254, 229, 0)",
    alignItems: "center",
    flexDirection: "row",
  },
  kakaologo: {
    width: 10,
    height: 10,
  },
  loginbuttonview: {
    flexDirection: "row",
  },
});
