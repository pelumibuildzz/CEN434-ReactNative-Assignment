import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Budget() {
    const [income, setIncome] = React.useState('');
    const [balance, setBalance] = React.useState(0);
    const [expenseDescription, setExpenseDescription] = React.useState('');
    const [expenseAmount, setExpenseAmount] = React.useState('');

    const setIncomeAmount = () => {
        const amount = parseFloat(income) || 0;
        setBalance(amount);
    }

    const addExpense = () => {
        const amount = parseFloat(expenseAmount) || 0;
        setBalance(balance - amount);
        setExpenseDescription('');
        setExpenseAmount('');
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Personal Budget</Text>

            <TextInput
                placeholder='Enter income'
                style={styles.textInput}
                value={income}
                keyboardType='numeric'
                onChangeText={setIncome}
            />
            <Pressable style={styles.button} onPress={setIncomeAmount}>
                <Text style={styles.buttonText}>Set Income</Text>
            </Pressable>

            <Text style={styles.balance}>Balance: ${balance.toFixed(2)}</Text>

            <TextInput
                placeholder='Expense description'
                style={styles.textInput}
                value={expenseDescription}
                onChangeText={setExpenseDescription}
            />

            <TextInput
                placeholder='Expense amount'
                style={styles.textInput}
                value={expenseAmount}
                keyboardType='numeric'
                onChangeText={setExpenseAmount}
            />

            <Pressable style={styles.button} onPress={addExpense}>
                <Text style={styles.buttonText}>Add Expense</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        color: "orange",
        textAlign: "center",
        marginBottom: 20
    },
    textInput: {
        height: 40,
        color: "black",
        borderColor: "orange",
        borderWidth: 1,
        backgroundColor: "white",
        padding: 5,
        marginBottom: 10
    },
    balance: {
        fontSize: 24,
        color: "orange",
        textAlign: "center",
        marginVertical: 20,
        fontWeight: "bold"
    },
    button: {
        backgroundColor: 'orange',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginVertical: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
