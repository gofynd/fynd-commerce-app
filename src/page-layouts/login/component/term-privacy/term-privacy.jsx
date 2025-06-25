import React from 'react';
import { View, Text, StyleSheet, Linking } from 'react-native';
import { useGlobalTranslation } from '../../../../helper/hooks';

/**
 * TermPrivacy component — text-only version
 */
const TermPrivacy = () => {
  const { t } = useGlobalTranslation('translation');

  const openLink = url => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  const TermsLink = () => (
    <Text style={styles.linkText} onPress={() => openLink('https://your-domain.com/terms-and-conditions')}>
      {t('resource.auth.login.terms_of_service')}
    </Text>
  );

  const PrivacyLink = () => (
    <Text style={styles.linkText} onPress={() => openLink('https://your-domain.com/privacy-policy')}>
      {t('resource.auth.login.privacy_policy')}
    </Text>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {t('resource.auth.login.agree_to_the')}{' '}
        <TermsLink />{' '}{' '}
        {t('resource.auth.login.and_symbol')}{' '}
        <PrivacyLink />
      </Text>
    </View>
  );
};

export default TermPrivacy;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 12,
    color: '#6c757d',
    lineHeight: 16.8,
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  linkText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#007bff',
  },
});
