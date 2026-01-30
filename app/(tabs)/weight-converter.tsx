import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

function Weightconverter() {

    let name = 'Pelumi';
    const [weightInLbs, setWeightInLbs] = useState('0.0');

    function changeWeight(text: string) {
        const weightInKg = parseFloat(text);
        const newWeightInLbs = (weightInKg * 2.20).toFixed(2);
        setWeightInLbs(newWeightInLbs);
    }

    return (
        <View style={styles.container}>
            Weight Converter
            <TextInput placeholder="Enter weight in Kg"
                onChangeText={text => {
                    changeWeight(text);
                }}
                keyboardType="numeric"
                style={styles.input}
            />

            <Text style={styles.text}>{name}'s Wieight in Pounds =
                <Text style={styles.accenttext}>{weightInLbs}</Text>
            </Text>
        </View>
    )
}

export default Weightconverter

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        fontSize: 24
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        margin: 12,
        padding: 10,
        color: 'white',
    },
    accenttext: {
        fontSize: 20,
        margin: 12,
        color: 'orange',
    },
    text: {
        fontSize: 16,
        margin: 12,
        color: 'white',
    }
})