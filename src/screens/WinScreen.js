import React from 'react';
import { View, Text, ImageBackground, Image, TouchableOpacity } from 'react-native';

const WinScreen = (props) => {

  const { navigation } = props;

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={{ uri: 'https://wallpaperaccess.com/full/154959.jpg' }} //--> Nomor 2
        style={{
          flex: 1, //--> Nomor 3
          justifyContent: 'center', //--> Nomor 3
          alignItems: 'center'
        }} //--> Nomor 3
        imageStyle={{ opacity: 0.5 }} //--> Nomor 4
      >
        <Image
          source={require('../../assets/images/congratulations.png')} //--> Nomor 5
          style={{ width: '100%', height: 200 }}
        />
        <View style={{
          borderWidth: 1, backgroundColor: 'lime',
          padding: 8, borderRadius: 10
        }}>
          <TouchableOpacity

            onPress={() => navigation.navigate('Home')}>

            <Text style={{
              textTransform: 'uppercase', //--> Nomor 7
              fontSize: 24,
              fontWeight: 'bold'
            }}>
              Play Again
            </Text>

          </TouchableOpacity>

        </View>
      </ImageBackground >
    </View >
  )
}

export default WinScreen;
