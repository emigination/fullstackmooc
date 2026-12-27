import { Alert } from 'react-native';
import Button from './Button'
import theme from '../theme';

const AlertButton = ({ alertTitle, message, confirmText, onPress, ...props }) => {
  const alert = () => {
    Alert.alert(alertTitle, message, [
      { text: 'Cancel' },
      { text: confirmText, onPress: onPress },
    ]);
  }

  return <Button onPress={alert} color={theme.colors.errorMessage} {...props} />;
};

export default AlertButton;

