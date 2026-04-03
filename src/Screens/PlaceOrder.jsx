import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Margins from '../styles/margin'
const PlaceOrder = () => {
  const Favorite = require('../Assets/favorite.png')
  const BackArrow = require('../Assets/BackArrow.png')
  const ShoppingBag = require('../Assets/ShoppingBag.png')
  const coupon = require('../Assets/coupon.png')
  const ProdeedPayment = require('../Assets/ProdeedPayment.png')
  const BelowLines = require('../Assets/Below Lines.png')
  return (
    <View styale={styles.container}>
      <View style={styles.headerContainer}>
        <Image source={BackArrow} />
        <Image source={ShoppingBag} />

        <Image source={Favorite} style={styles.favImg} />

      </View>

      <View style={styles.product}>

      </View>

      <View style={styles.Coupan}>

        <Image source={coupon} style={styles.ImgCpn} />
        <Text style={styles.applyCpn}>Apply Coupons</Text>
        <Text style={styles.select}>Select</Text>

        <Image source={BelowLines} style={styles.belowLineFirst} width={340} />

        <View>
          <Text style={styles.orderDetaisls}>Order Payment Datails</Text>
          <Text style={styles.orderAmnt}>Order Amounts</Text>
          <View style={styles.cnvienceKnow}>

            <Text>Convenience</Text>
            <Text style={styles.knowMore}>Know More</Text>

          </View>

          <Text style={styles.freeDil}>Delivery Fee</Text>

          <Image source={BelowLines} style={styles.belowLine} width={340} />

          <View style={styles.orderTotalBlock}>
            <Text style={styles.OrderTotal}>Order Total</Text>
            <Text style={styles.Emi}>EMI  Available </Text>
            <Text style={styles.details}>Details</Text>
          </View>

        </View>
      </View>
      <View style={styles.paymentBlock}>
        <Text style={styles.viewDetails}>View Details</Text>
        <Image source={ProdeedPayment} style={styles.payment} />
      </View>

    </View>
  )
}

export default PlaceOrder

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    height: 852
  },


  headerContainer: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Margins.smallMargin,
    height: 24,
    width: 341.79,
    marginLeft: Margins.smallerOne,

    backgroundColor: Color.backGroundColor,
  },
  favImg: {
    marginLeft: Margins.smallest
  },
  select: {
    marginLeft: Margins.marginOneThirty,
    color: Color.buttonColor,

  },
  belowLineFirst: {
    marginTop: Margins.extraSmallMargin,
    marginBottom: Margins.extraSmallMargin
  },
  orderDetaisls: {
    fontSize: 17,
    fontWeight: 500
  },
  orderAmnt: {
    marginTop: Margins.marginTwoSix
  },
  cnvienceKnow: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    height: 20,
    width: 358,
    marginTop: Margins.verSmallMargin
  },


  product: {
    height: 153,
    width: 332,
    borderWidth: 1,
    borderColor: 'white',
    marginHorizontal: 'auto',
    marginTop: Margins.smallthreeSeven,

    backgroundColor: Color.backGroundColor,

  },
  Coupan: {
    backgroundColor: Color.backGroundColor,
    borderWidth: 1,
    width: 342,
    height: 358,
    borderBlockEndColor: Color.backGroundColor,
    borderBlockStartColor: Color.backGroundColor,
    borderLeftColor: Color.backGroundColor,
    borderRightColor: Color.backGroundColor,

    marginHorizontal: 'auto',
    marginTop: Margins.extraSmallMargin,
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  ImgCpn: {
    marginLeft: 10
  },
  applyCpn: {
    marginLeft: Margins.smallTen,
  },

  knowMore: {
    color: Color.buttonColor,
    marginLeft: Margins.smallMarginTwenty,
    fontWeight: '600'
  },
  freeDil: {
    marginTop: Margins.verSmallMargin
  },
  belowLine: {
    marginTop: Margins.marginThirtFiveHalf
  },
  orderTotalBlock: {
    height: 51,
    width: 353
  },
  OrderTotal: {
    fontSize: 17,
    fontWeight: '500',
    marginTop: Margins.smallMarginTwenty
  },
  details: {
    fontSize: 12, 
    
    color: Color.buttonColor,
    position: 'absolute',
    left: 120,
    bottom: -22,
    fontWeight: 600
  },
  Emi: {
    fontSize: 16,
    fontWeight: 400,
    marginTop: Margins.verSmallMargin
  },
  paymentBlock: {
    borderWidth: 1,
    width: 393,
    height: 146,
    borderColor: Color.borderColor,
    marginHorizontal: 'auto',
    marginTop: Margins.FourFourMargin,
    borderRadius: 24,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: Color.blockColor,

  },
  viewDetails: {
    marginTop: Margins.marginFiftyEight
  },

  payment: {
    marginTop: Margins.smallest
  }

})