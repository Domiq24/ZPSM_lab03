/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Text, View, TouchableOpacity } from 'react-native';
import react, { useState } from 'react';

function App() {
  const [isVisible, setVisible] = useState(false);

  return (
    <View
        style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
      <Text>Zadanie 2</Text>
      <TouchableOpacity onPress={() => {setVisible(!isVisible)}}>
        <Text>{isVisible ? "Ukryj" : "Pokaż"}</Text>
      </TouchableOpacity>
      {isVisible && <Text>Dominik Polityło</Text>}
    </View>
  );
}

export default App;
