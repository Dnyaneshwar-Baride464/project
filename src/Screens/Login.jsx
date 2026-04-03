import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import FontSizes from '../../src/styles/FontSizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'


const App = () => {
  const Navigation = useNavigation()
  const GoogleImg = require('../Assets/Buttons.png')
  const Lock = require('../Assets/lock.png')
  const Eye = require('../Assets/eye.png')

  const userImg = require('../Assets/User.png')

  return (
    <View style={styles.container}>

      <View style={styles.welcomWrapper}>
        <Text style={styles.welcome}>Welcome
          Back!
        </Text>
      </View>

      <View>

        <Image source={userImg} style={styles.UserIcon} />
        <View style={styles.inputWrapper}>
          <TextInput style={styles.input} placeholder='Username or Email' />
        </View>

        <Image source={Lock} style={styles.ImageIcon} />
        <View>
          <TextInput style={styles.PasswordInput} placeholder='Password' />
        </View>
        <Image source={Eye} style={styles.ShowHideIcon} />


      </View>
      <TouchableOpacity style={styles.forgotPassword} onPress={() => Navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotTxt}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginBtn} onPress={() => Navigation.navigate('GetStarted')}>
        <Text style={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>

      <View style={styles.ContinueWithContainer}>
        <View style={styles.contnueWith}>
          <Text style={styles.ContinueWithTxt}>- OR Continue with -</Text>

          <View style={styles.footerButton}>
            <Image source={GoogleImg} />
          </View>
          <View style={{ justifyContent: 'space-evenly', flexDirection: 'row', height: 17, width: '194', marginTop: 28 }}>

            <Text style={{ fontSize: FontSizes.m }}>Create an Account  </Text>


            <TouchableOpacity onPress={() => Navigation.navigate('CreateAccount')}>
              <Text style={styles.signUp}>SignUp</Text>
            </TouchableOpacity>




          </View>

        </View>

      </View>
    </View>
  )
}

export default App

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  welcome: {
    fontSize: FontSizes.XXl,
    fontWeight: 700,
  },

  welcomWrapper: {
    height: 83,
    width: 185,
    marginLeft: 32,
    marginTop: Margins.Marginlarge
  },

  UserIcon: {
    position: 'absolute',
    left: 43,
    top: 52,
    zIndex: 1,
  },
  ImageIcon: {
    position: 'absolute',
    left: 43,
    top: 140,
    zIndex: 1,
  },
  ShowHideIcon:{
 position: 'absolute',
    left: 310,
    top: 140,
    zIndex: 1,
  },
  inputWrapper: {

  },

  input: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: Margins.extraSmallMargin,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    paddingLeft: 38
  },

  PasswordInput: {
    height: 55,

    width: 317,
    borderRadius: 10,
    marginTop: Margins.smallest,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    paddingLeft: 38

  },

  loginBtn: {
    height: 55,
    width: 317,
    borderRadius: 4,
    backgroundColor: Color.buttonColor,
    marginTop: Margins.smallMargin,
    marginLeft: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#A8A8A9'
  },
  loginText: {
    textAlign: 'center',
    fontSize: FontSizes.Ml,
    color: 'white'
  },
  forgotPassword: {
    marginLeft: 242,
    marginTop: Margins.smallestOne,
  },
  forgotTxt: {
    color: Color.buttonColor
  },


  ContinueWithContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // height:136,
    // width:194
    marginTop: 74
  },

  contnueWith: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 15,
    width: 125,
    marginTop: 74
  },

  ContinueWithTxt: {
    textAlign: 'center'
  },
  footerButton: {
    marginTop: 35,
  },
  signUp: {
    color: Color.buttonColor,
    textDecorationLine: 'underline'
  }

})