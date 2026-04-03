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

        <View>
          <Image source={Lock} style={styles.ImageIcon} />
          <TextInput style={styles.PasswordInput} placeholder='Password' />

          <Image source={Eye} style={styles.ShowHideIcon} />
        </View>

        <View>
          <Image source={Lock} style={styles.ImageIcon} />
          <TextInput style={styles.ConfirmPassword} placeholder='Confirm Password'/>
          <Image source={Eye} style={styles.ShowHideIcon} />
        </View>

        <Text style={styles.registerTxt}>By clicking the Register button, you agree to the public offer</Text>

      </View>


      <TouchableOpacity style={styles.loginBtn} onPress={() => Navigation.navigate('GetStarted')}>
        <Text style={styles.loginText}>
          Create An Account
        </Text>
      </TouchableOpacity>

      <View style={styles.ContinueWithContainer}>
        <View style={styles.contnueWith}>
          <Text style={styles.ContinueWithTxt}>- OR Continue with -</Text>

          <View style={styles.footerButton}>
            <Image source={GoogleImg} />
          </View>
          <View style={{ justifyContent: 'space-evenly', flexDirection: 'row', height: 17, width: '194', marginTop: 28 }}>

            <Text style={{ fontSize: FontSizes.m }}> I have already an account  </Text>


            <TouchableOpacity onPress={() => Navigation.navigate('Login')}>
              <Text style={styles.LogIn}>Login</Text>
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
    marginLeft: 32
  },

  welcome: {
    fontSize: FontSizes.XXl,
    fontWeight: 700,
  },

  welcomWrapper: {
    height: 83,
    width: 185,
    marginTop: Margins.MarginSmall
  },

  UserIcon: {
    position: 'absolute',
    left: 10,
    top: 52,
    zIndex: 1,
  },
  ImageIcon: {
    position: 'absolute',
    left: 15,
    top: 48,
    zIndex: 1,
  },
  ShowHideIcon: {
    position: 'absolute',
    left: 282,
    top: 50,
    zIndex: 1,
  },

  input: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: Margins.extraSmallMargin,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
    paddingLeft: 38

  },

  PasswordInput: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: Margins.smallest,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
    paddingLeft: 38

  },

  ConfirmPassword: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: Margins.smallest,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
        paddingLeft: 38


  },

  registerTxt: {
    marginTop: 19,
    fontStyle: 'Montserrat',
    height: 30,
    width: 258,
    fontSize: FontSizes.s



  },

  loginBtn: {
    height: 55,
    width: 317,
    borderRadius: 4,
    backgroundColor: Color.buttonColor,
    marginTop: 38,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loginText: {
    textAlign: 'center',
    fontSize: FontSizes.Ml,
    color: 'white'
  },



  ContinueWithContainer: {

    // height:136,
    // width:194
    marginTop: 40,
    marginLeft: 100

  },

  contnueWith: {
    alignItems: 'center',
    height: 15,
    width: 125,

  },

  ContinueWithTxt: {
  },
  footerButton: {
    marginTop: 35,
  },
  LogIn: {
    color: Color.buttonColor,
    textDecorationLine: 'underline'
  }

})