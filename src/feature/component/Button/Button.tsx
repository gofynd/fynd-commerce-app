import { View, Text } from 'react-native'
import React, { FC } from 'react'
import styles from './styles'

const Button:FC = () => {
  return (
    <View style={styles.container}>
      <Text>Button;</Text>
    </View>
  )
}

export default Button;