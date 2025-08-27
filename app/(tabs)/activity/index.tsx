import NotFound from '@/app/+not-found';

import { usePathname, useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
    const router = useRouter();
    const pathname = usePathname();

    if (
        ![
            '/activity',
            '/activity/Followers',
            '/activity/Replies',
            '/activity/Mentions',
            '/activity/Quotes',
            '/activity/Reposts',
            '/activity/Verified',

        ].includes(pathname)
    ) {
        return <NotFound />;
    }
    return (
        <View
         style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
         }}
        >
            <View>
                <TouchableOpacity onPress={() => '/activity'}>
                    <Text>All</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => '/activity/Followers'}>
                    <Text>Followers</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => '/activity/Replies'}>
                    <Text>Replies</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => '/activity/Mentions'}>
                    <Text>Mentions</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => '/activity/Quotes'}>
                    <Text>Quotes</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity  onPress={() => '/activity/Reposts'}>
                    <Text>Reposts</Text>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={() => '/activity/Verified'}>
                    <Text>Verified</Text>
                </TouchableOpacity>
            </View>



            
        </View>
    )
}