import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Post() {
    return (
        <View
        style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <Text>게시글 상세 페이지</Text>

            <View style={{ position: 'relative' }}>
                <TouchableOpacity style={styles.button}>
                </TouchableOpacity>


            


            <View>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text>돌아가기</Text>
                </TouchableOpacity>
            </View>
        </View>
        </View>
    );
}

const styles = StyleSheet.create({
    button:{
        width: 100,
        height: 50,
        backgroundColor: 'white',
        
    }
})