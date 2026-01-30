import ParallaxScrollView from "@/components/parallax-scroll-view"
import { ThemedText } from "@/components/themed-text"
import { Collapsible } from "@/components/ui/collapsible"
import { Image } from "expo-image"
import { StyleSheet, View } from "react-native"
function ClassScreen() {
    return (
        <ParallaxScrollView
            headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
            headerImage={
                <Image
                    source={require('@/assets/images/partial-react-logo.png')}
                    style={styles.reactLogo}
                />
            }
        >
            <ThemedText type="title" >CEN 434</ThemedText>
            <Collapsible title="Course Description">
                <ThemedText>
                    This course provides an in-depth study of advanced topics in computer
                </ThemedText>
            </Collapsible>

            <View style={{ height: 500, justifyContent: 'center', alignItems: 'center', }}>
                Title
            </View>
        </ParallaxScrollView>
    )
}

export default ClassScreen

const styles = StyleSheet.create({
    reactLogo: {
        width: 80,
        height: 80,
        marginBottom: 16,
    },
})