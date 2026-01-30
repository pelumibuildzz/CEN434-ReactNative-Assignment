import React from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function TextEditor() {
    const [text, setText] = React.useState('');

    const saveText = () => {
        Alert.alert('Text Saved', 'Your text has been saved successfully.');
    }

    const clearText = () => {
        setText('');
        Alert.alert('Text Cleared', 'The text has been cleared.');
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Text Editor</Text>
            <TextInput
                placeholder='Write Text Here...'
                style={styles.textInput}
                value={text}
                keyboardType='numeric'
                onChangeText={text => setText(text)}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBlockStart: 20 }}>
                <Pressable style={styles.button} onPress={saveText}>
                    <Text style={styles.buttonText}>Save Text</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={clearText}>
                    <Text style={styles.buttonText}>Clear Text</Text>
                </Pressable>
            </View>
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
        color: "orange",
        textAlign: "center",
        marginBlockEnd: 10
    },
    textInput: {
        height: 75,
        color: "black",
        borderColor: "orange",
        borderWidth: 1,
        backgroundColor: "white",
        padding: 2
    },
    button: {
        backgroundColor: "orange",
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: 'bold',
    },
});
