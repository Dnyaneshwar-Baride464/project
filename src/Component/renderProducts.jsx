// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

//  const renderProducts = ({ item }) => {
//     return (
//       <TouchableOpacity style={styles.cart} onPress={() => Navigation.navigate('WishList')}>
//         <Image
//           source={{ uri: item.image }}
//           style={styles.productImage}
//         />
//         <Text numberOfLines={1} style={styles.title}>
//           {item.title}
//         </Text>
//         <Text numberOfLines={2} style={styles.description}>{item.description}</Text>

//         <Text style={styles.price}>₹ {item.price}</Text>
//         <Text style={styles.rating}> ⭐ {item.rating?.rate}  ({item.rating?.count})</Text>


//       </TouchableOpacity>
//     )
//   }

// export default renderProducts

// const styles = StyleSheet.create({
//     cart: {
//     marginTop: 20,
//     flex: 1,
//     marginLeft: 10,
//     marginRight: 10,
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 5,
//     backgroundColor: '#fff',
//     borderColor: 'white',
//     elevation: 2,
//   },
//     productImage: {
//     backgroundColor: '#fff',
//     height: 120,
//     width: '100%',
//     resizeMode: 'contain'
//   },

//   title: {
//     fontSize: 12,
//     marginTop: 10,
//     fontWeight: '800'
//   },

//   price: {
//     fontWeight: 'bold',
//     marginTop: 5
//   },

//   rating: {
//     marginTop: 10
//   },

//   description: {
//     marginTop: 5
//   }
// })