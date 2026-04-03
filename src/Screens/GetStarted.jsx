import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import FontSizes from '../styles/FontSizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'


const GetStarted = () => {
    const Navigation = useNavigation()

    const BgImg = require('../Assets/getStartedImg.png')
    return (
        <View style={styles.container} >
            <View style={styles.BgImgWrapper}>
                <Image source={BgImg} style={styles.BgImg} />

                <View style={styles.ImgTxt}>
                    <Text style={styles.Txt}>
                        You want                 Authentic, here                      you go!
                    </Text>
                    <Text style={styles.findItTxt}>Find it here, buy it now!</Text>
                </View>

                <TouchableOpacity style={styles.getStarted} onPress={() => Navigation.navigate('MainTab')}>
                    <Text >
                        Get Started
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default GetStarted

const styles = StyleSheet.create({


    BgImgWrapper: {
        height: 844,
        width: 392
    },

   
    ImgTxt: {
        position: 'absolute',
        marginTop: 482,

    },

    Txt: {
        fontSize: FontSizes.Xl,
        color: '#FFFFFF',
        textAlign: 'center'
    },

    findItTxt: {
        color: '#F2F2F2',
        marginLeft:Margins.smallerMargin,
        textAlign: 'center',
        alignItems: 'center',
        marginTop: Margins.smallestMargin,
        fontSize: FontSizes.m

    },

    getStarted: {
        height: 55,
        width: 279,
        borderRadius: 4,
        backgroundColor: Color.buttonColor,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 44,
        left: 55,


    }





})