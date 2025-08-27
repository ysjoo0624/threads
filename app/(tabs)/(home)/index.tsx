
import { BlurView } from "expo-blur";
import { usePathname, useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const isloggedin = false;

  console.log("pathname", pathname);
  console.log("insets", insets);
  return (
    <>
    <View style={[styles.container, 
    { paddingTop: insets.top }, { paddingBottom: insets.bottom }]}>
      <BlurView intensity={100} style={styles.headerWrapper}>
        <View style={styles.header}>
          <View style={styles.headerlogo}>
            <Image 
              source={require("../../../assets/images/react-logo.png")}
              style={styles.headerlogo} />
          </View>
        </View>
      {/* 로그인 버튼 */}
        {!isloggedin && (
          <TouchableOpacity
            style={styles.loginbutton} 
            onPress={()=> router.navigate('/login')}>
              <Text style={styles.buttontext}>로그인</Text>
          </TouchableOpacity>
      )}    

      <View style={{backgroundColor: 'black'}}>
      <TouchableOpacity
        style={styles.pracbutton}
        onPress={() => router.navigate('/practice')}>
      <Text style={{color: 'white'}}>안녕하세요</Text>
      </TouchableOpacity>
      </View>


      </BlurView>
      {isloggedin && (
      <View style={styles.tabcontainer}>
        <View style={styles.tab}>
          <TouchableOpacity onPress={() => router.navigate('/')}>
            <Text style={{ color: pathname === "/" ? "red" : "black "}}>For you</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tab}>
          <TouchableOpacity onPress={() => router.navigate('/following')}>
            <Text style={{ color: pathname === "/" ? 'black' : 'red'}}>Following</Text>
          </TouchableOpacity>
        </View>
      </View>
      )}
      <View>
          <TouchableOpacity onPress={() => router.navigate('/[username]/post/[postID]')}>
            <Text>게시글 1</Text>
          </TouchableOpacity>
      </View>
      <View>
          <TouchableOpacity onPress={() => router.navigate('/[username]/post/[postID]')}>
            <Text>게시글 2</Text>
          </TouchableOpacity>
      </View>
      <View>
          <TouchableOpacity onPress={() => router.navigate('/[username]/post/[postID]')}>
            <Text>게시글 3</Text>
          </TouchableOpacity>
      </View>

    </View>
    </>
  );
}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center'
  },
  tabcontainer:{
    flexDirection: 'row',
  },
  tab:{
    flex: 1,
    alignItems: 'center',
  },
  header:{
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10
  },
  headerlogo: {
    width: 42,
    height: 42,
  },
  loginbutton: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: 'black',
    borderColor: 'black',
    borderWidth: 1,
    padding: 10,
    borderRadius: 15,
    
  alignItems: 'center',
  justifyContent: 'center'
  },
  headerWrapper: {
  width: '100%',
  alignItems: 'center', // 로고 가운데 정렬용
  justifyContent: 'center',
  paddingVertical: 10,
  position: 'relative', // absolute 기준점
  backgroundColor: 'transparent'
},
buttontext:{
  color: 'white',
},

pracbutton: {
  width: 3000,
  color: 'black'
}
})
