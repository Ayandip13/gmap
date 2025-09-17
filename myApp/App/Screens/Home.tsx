import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../Components/Home/Header'

const Home = () => {
  return (
    <View style={styles.container}>
      <Header />
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    padding: 20
  }
})