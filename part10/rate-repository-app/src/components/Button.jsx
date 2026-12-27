import { Button as NativeButton, StyleSheet, View } from 'react-native';

import theme from '../theme';

const styles = StyleSheet.create({
  button: {
    margin: 15,
  },
});

const Button = (props) => {
  const color = props.color || theme.colors.primary
  return <View style={styles.button}><NativeButton color={color} {...props} /></View>;
};

export default Button;

