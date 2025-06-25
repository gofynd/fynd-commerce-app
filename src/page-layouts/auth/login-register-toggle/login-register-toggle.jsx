import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import loginIconAsset from '../../../assets/images/login_icon.svg';
import { useGlobalTranslation } from '../../../helper/hooks';

/**
 * A button to toggle between login and registration screens.
 * @param {Object} props
 * @param {string} [props.label] - Custom text label; defaults to "Go to Register"
 * @param {Function} [props.onClick] - Callback when pressed
 */
const LoginRegisterToggle = ({ label, onClick = () => {} }) => {
  const { t } = useGlobalTranslation('translation');
  const btnLabel = label || t('resource.common.go_to_register');

  return (
    <TouchableOpacity style={styles.button} onPress={onClick}>
     <Image source={loginIconAsset} style={{ width: 24, height: 24 }} />
      <Text style={styles.label}>{btnLabel}</Text>
    </TouchableOpacity>
  );
};

export default LoginRegisterToggle;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // centers everything horizontally
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#CED4DA',
    width: '100%',
    marginTop: 12,
    height: 48,
  },
  icon: {
    width: 24,
    height: 24,
  },
  label: {
    flex: 1,
    textAlign: 'center',
    color: '#212529',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.6,
    textTransform: 'uppercase',
  },
});