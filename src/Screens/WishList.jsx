import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import BottomTab from '../Naviagtion/BottomTab';
// import fetchProducts from '../Api/GetApi'

const WishList = () => {
  const vip = require('../Assets/vip.png')
  const nearestStore = require('../Assets/nearestStore.png')
  const returnPloicy = require('../Assets/returnPloicy.png')

  const [sizes, setSizes] = useState('');
  // const [details, setDetails]= useState([])

  //   useEffect=(()=>{
  // const getData = async () => {
  //       const result = await fetchProducts()
  //       setDetails(result)
  //     }

  //     getData()
  //   },[])

  const Navigation = useNavigation()

  const goToMart = require('../Assets/goToMart.png')
  return (
    <View style={styles.WishListContainer}>
      <View>
        <Image />
      </View>

      <Text style={{ marginTop: 20 }}>Size:{sizes}</Text>

      <View style={styles.sizeWrapper}>
        <TouchableOpacity style={styles.sizes} onPress={() => setSizes()}>
          <Image />
          <Text>5UK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sizes}>
          <Image />
          <Text>5UK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sizes}>
          <Image />
          <Text>5UK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sizes}>
          <Image />
          <Text>5UK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sizes}>
          <Image />
          <Text>5UK</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.productDetails}>


        <Text></Text>

        <View style={styles.bottomImg}>
          <Image source={nearestStore} />
          <Image source={vip} />
          <Image source={returnPloicy} />
        </View>


      </View>
      <TouchableOpacity style={{ marginTop: 12 }} onPress={() => Navigation.navigate('PlaceOrder')}>
        <Image source={goToMart} />
      </TouchableOpacity>
      <View>
        {/* <BottomTab/> */}

      </View>

    </View>
    
  );
};

export default WishList;

const styles = StyleSheet.create({
  sizeWrapper: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 7,
    height: 32,
    width: 288,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizes: {
    height: 32,
    width: 51,
    borderRadius: 4,
    borderWidth: 1.5,
    backgroundColor: '#FA7189',
    borderBlockColor: '#FA7189',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  productDetails: {
    height: 198,
    width: 343,
    borderWidth: 1,
    marginTop: 30,
    borderColor: 'white',

  },
  bottomImg:{
    flexWrap:'wrap',
    flexDirection:'row',
    position:'absolute',
    bottom:0,
    gap:4
  },
  WishListContainer: {
    marginLeft: 16,
    marginRight: 16,
    justifyContent: 'center',
  }
});
