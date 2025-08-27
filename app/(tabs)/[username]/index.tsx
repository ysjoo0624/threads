import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Username() {
    const router = useRouter();
    const { username } = useLocalSearchParams();
            // @zzoys, 아이디 받아오는 상수 설정?
    return (
        <View
         style={{
            flex: 1,
            justifyContent:'center',
            alignItems: 'center'
         }}
        >
            <View>
                <TouchableOpacity onPress={() => router.push('/$[username]')}>
                    <Text>Tweets</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => router.push('/$[username]]/Replies')}>
                    <Text>Replies</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => router.push('/$[username]/Reposts')}>
                    <Text>Repposts</Text>
                </TouchableOpacity>
            </View>

        </View>

        

        

    );
}