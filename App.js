import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert, Button, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [targetNum, setTargetNum] = useState (Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [guessCount, setGuessCount] = useState(0);

  const handleGuess = () => {
    const num = parseInt(guess);

    if (isNaN(num)) {
      Alert.alert("Error", "Please enter a valid number.");
      return;
    }

    if (guess > 100) {
      Alert.alert("Error", "Please enter a valid number between 1 - 100")
      return;
    }

    setGuessCount(prev => prev + 1);

    if (num < targetNum) {
      setMessage(`Your guess ${num} is too low`); 
    } else if (num > targetNum) {
      setMessage(`Your guess ${num} is too high`);
    } else {
      Alert.alert(`You guessed the number in ${guessCount + 1} guesses `)
    

    setTargetNum(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("");
    setGuessCount(0);

  }

  setGuess("");
  };
  


  
  return (
    <View style={styles.container}>
    <Text> Guess a number between 1 - 100 </Text>
    <TextInput
    style={{ width: 200, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 5 }}
    keyboardType ='numeric'
    placeholder='Enter your guess'
    value={guess}
    onChangeText={text => setGuess(text)}
    />
    <Button 
    title="Make guess" onPress={handleGuess}
    />
    {message !== '' && <Text>{message}</Text>}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
