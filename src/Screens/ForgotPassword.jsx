import { StyleSheet, Text, TextInput, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import FontSizes from '../styles/FontSizes'
import Margins from '../styles/margin'
import Color from '../styles/Colors'

const ForgotPassword = () => {

  const MailIcon = require('../Assets/Mail.png')
  return (
    <View style={styles.container}>
      <View style={styles.ForgotView}>
        <Image source={MailIcon} style={styles.mailIcon} />
        <Text style={styles.forgotTxt}>Forgot             Password?</Text>
        <TextInput
          placeholder='Enter your email address'
          style={styles.email}
        />
        <Text style={styles.txt}>* We will send you a message to set or reset                                               your new password</Text>
      </View>
      <TouchableOpacity style={styles.submit}>

        <Text style={styles.SubmitTxt}>Submit</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ForgotPassword

const styles = StyleSheet.create({

  container: {
    marginLeft: 30
  },

  ForgotView: {
    marginTop: Margins.Marginlarge
  },

  forgotTxt: {
    fontSize: FontSizes.XXl,
    fontWeight: '700'
  },

  email: {
    height: FontSizes.XXXl,
    width: 317,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: Margins.smallest,
    paddingLeft: 33

  },
  txt: {
    fontSize: FontSizes.s,
    marginTop: Margins.smallest,
    height: 48,
    width: 282,
    fontWeight: '400'
  },
  submit: {
    height: 55,
    width: 317,
    borderWidth: 1,
    borderRadius: 4,
    marginTop: 26,
    backgroundColor: Color.buttonColor,
    alignItems: 'center',
    justifyContent: 'center'
  },
  SubmitTxt: {
    color: Color.bgColor,
    fontSize: FontSizes.Ml
  },
  mailIcon: {
    position: 'absolute',
    top: 137,
    marginLeft: Margins.verSmallMargin
  }
})