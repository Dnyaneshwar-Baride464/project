import {
  Image,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Text,
  FlatList,
  ActivityIndicator
} from 'react-native'
import React, { useEffect, useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import Color from '../styles/Colors'
import FontSizes from '../styles/FontSizes'
import { fetchProducts } from '../Api/GetApi'

const Home = () => {

  const Navigation = useNavigation()

  const ProfilePicture = require('../Assets/profilePicture.png')
  const LeftIcon = require('../Assets/leftIcon.png')
  const mike = require('../Assets/mike.png')
  const filter = require('../Assets/filter.png')
  const sort = require('../Assets/sort.png')
  const StylishLogo = require('../Assets/StylishLogo.png')
  const FirstImg = require('../Assets/ImageOne.png')
  const SecondImg = require('../Assets/ImageTwo.png')
  const ThirdImg = require('../Assets/ImageThree.png')
  const FourthImg = require('../Assets/ImageFour.png')
  const FifthImg = require('../Assets/ImageFive.png')

  // State
  const [products, setProducts] = useState([])

  const [searchProduct, setSearchProduct] = useState('')
  const [FilteredData, setFilteredData] = useState([])

  const handleSearch = (query) => {
    setSearchProduct(query)

    const filtered = products.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())

    )
    setFilteredData(filtered)
  }

  //Fetch API
  useEffect(() => {

     const getData = async () => {
    console.log('hit');

    const result = await fetchProducts()
    console.log(result, 'result');

    setProducts(result.product)
    console.log(result);
  }

    getData()
  }, [])

 


  //  Card
  const renderProducts = ({ item }) => {
    return (
      <TouchableOpacity style={styles.cart} onPress={() => Navigation.navigate('WishList')}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
        />
        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>
        <Text numberOfLines={2} style={styles.description}>{item.description}</Text>

        <Text style={styles.price}>₹ {item.price}</Text>
        <Text style={styles.rating}> ⭐ {item.rating?.rate}  ({item.rating?.count})</Text>


      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container} >

      {/* Header */}
      <View style={styles.headerContent}>
        <TouchableOpacity style={styles.profileWrapper}>
          <Image source={ProfilePicture} style={styles.profileImg} />
        </TouchableOpacity>


        <TouchableOpacity>
          <Image source={StylishLogo} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.LeftIcon}>
          <Image source={LeftIcon} style={styles.LeftIconImg} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.subContainer}>
        <TextInput style={styles.SearchInput} placeholder="Search an Products"
          value={searchProduct}
          onChangeText={handleSearch}
        />
        <Ionicons
          name="search-outline"
          size={20}
          style={styles.searchIcon}
        />
        <TouchableOpacity>
          <Image source={mike} style={styles.mike} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.Home}>
        <Text style={styles.heading}>All Featured</Text>
        <TouchableOpacity style={{ position: 'absolute', top: -13, right: 90 }}>
          <Image source={sort} />
        </TouchableOpacity>

        <TouchableOpacity style={{ position: 'absolute', top: -13, right: 10 }}>
          <Image source={filter} />
        </TouchableOpacity>
      </View>

      <View style={styles.categoryContainer}>
        <TouchableOpacity>
          <Image source={FirstImg} />
          <Text style={styles.categoryTxt}>Beauty</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={SecondImg} />
          <Text style={styles.categoryTxt}>Fashion</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={ThirdImg} />
          <Text style={styles.categoryTxt}>Kids</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={FourthImg} />
          <Text style={styles.categoryTxt}>Mens</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={FifthImg} />
          <Text style={styles.categoryTxt}>Womens</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      {/* {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 50 }} /> */}
      {/* ) : ( */}
      <FlatList
        data={FilteredData.length > 0 ? searchProduct : products}
        renderItem={(renderProducts)}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      {/* )} */}
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 270
  },

  headerContent: {
    height: 56,
    flexDirection: 'row-reverse',
    marginTop: 35,
    justifyContent: 'space-between',
    paddingHorizontal: 16
  },

  profileImg: {
    height: 40,
    width: 40
  },

  LeftIconImg: {
    height: 40,
    width: 40
  },

  subContainer: {
    marginTop: 10,
    alignItems: 'center'
  },

  SearchInput: {
    borderWidth: 1,
    height: 40,
    width: '90%',
    borderRadius: 6,
    paddingLeft: 40,
    borderColor: 'white',
    elevation: 30
  },

  searchIcon: {
    position: 'absolute',
    left: 30,
    top: 10
  },

  mike: {
    position: 'absolute',
    right: -150,
    top: -31
  },

  Home: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    marginTop: 20,
    marginLeft: 22,
    justifyContent: 'space-between'
  },

  heading: {
    fontSize: FontSizes.M,
    fontWeight: '600',
    color: '#000'
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 20,
    marginLeft: 30,
    elevation: 2
  },

  categoryTxt: {
    marginLeft: 5
  },

  cart: {
    marginTop: 20,
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    borderWidth: 1,
    borderRadius: 8,
    padding: 5,
    backgroundColor: '#fff',
    borderColor: 'white',
    elevation: 2,
  },

  productImage: {
    backgroundColor: '#fff',
    height: 120,
    width: '100%',
    resizeMode: 'contain'
  },

  title: {
    fontSize: 12,
    marginTop: 10,
    fontWeight: '800'
  },

  price: {
    fontWeight: 'bold',
    marginTop: 5
  },

  rating: {
    marginTop: 10
  },

  description: {
    marginTop: 5
  }
})