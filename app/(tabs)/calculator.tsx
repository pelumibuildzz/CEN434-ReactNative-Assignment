import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Calculator() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [operation, setOperation] = useState('+');
    const [result, setResult] = useState<number>(0);

    const calculate = () => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (isNaN(n1) || isNaN(n2)) {
            return;
        }

        let calculatedResult: number;

        switch (operation) {
            case '+':
                calculatedResult = n1 + n2;
                break;
            case '-':
                calculatedResult = n1 - n2;
                break;
            case '*':
                calculatedResult = n1 * n2;
                break;
            case '/':
                calculatedResult = n2 !== 0 ? n1 / n2 : 0;
                break;
            default:
                calculatedResult = 0;
        }

        setResult(calculatedResult);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculator</Text>

            <TextInput
                style={styles.input}
                placeholder="First Number"
                keyboardType="numeric"
                value={num1}
                onChangeText={setNum1}
            />

            <TextInput
                style={styles.input}
                placeholder="Second Number"
                keyboardType="numeric"
                value={num2}
                onChangeText={setNum2}
            />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
                <Pressable style={styles.button} onPress={() => setOperation('+')}>
                    <Text style={styles.buttonText}>+</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setOperation('-')}>
                    <Text style={styles.buttonText}>-</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setOperation('*')}>
                    <Text style={styles.buttonText}>*</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setOperation('/')}>
                    <Text style={styles.buttonText}>/</Text>
                </Pressable>
            </View>

            <Pressable style={styles.button} onPress={calculate}>
                <Text style={styles.buttonText}>Calculate</Text>
            </Pressable>

            {result !== null && (
                <Text style={styles.result}>Result: {result}</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        color: "white"
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: "white"
    },
    input: {
        borderWidth: 1,
        borderColor: 'white',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
        color: "white"
    },
    result: {
        fontSize: 20,
        marginTop: 20,
        textAlign: 'center',
        color: "orange"
    },
    button: {
        backgroundColor: 'orange',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});