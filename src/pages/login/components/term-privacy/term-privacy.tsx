import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {View, Linking} from 'react-native';
import {Text} from '../../../../components/ui';
import {getTermPrivacyStyles} from './term-privacy.style';
import {useThemedStyles} from '../../../../shared/hooks/use-themed-styles';
import {useApplicationConfig} from '../../../../shared/hooks/use-application-config';
import Logger from '../../../../shared/utils/logger';

/**
 * TermPrivacy component — text-only version
 */
const TermPrivacy = () => {
  const {t} = useTranslation('translation');
  const styles = useThemedStyles(getTermPrivacyStyles);
  const {webSiteDomain} = useApplicationConfig();

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err =>
      Logger.error('TermPrivacy', 'Failed to open URL:', err),
    );
  };

  const termsLink = useCallback(
    () => (
      <Text
        variant="body"
        fontWeight="bold"
        style={styles.linkText}
        onPress={() =>
          openLink('https://' + webSiteDomain + '/terms-and-conditions')
        }>
        {t('resource.auth.login.terms_of_service')}
      </Text>
    ),
    [styles.linkText, t, webSiteDomain],
  );

  const privacyLink = useCallback(
    () => (
      <Text
        variant="body"
        fontWeight="bold"
        style={styles.linkText}
        onPress={() =>
          openLink('https://' + webSiteDomain + '/privacy-policy')
        }>
        {t('resource.auth.login.privacy_policy')}
      </Text>
    ),
    [styles.linkText, t, webSiteDomain],
  );

  return (
    <View style={styles.container}>
      <Text variant="body" style={styles.text}>
        {t('resource.auth.login.agree_to_the')} {termsLink()}{' '}
        {t('resource.auth.login.and_symbol')} {privacyLink()}
      </Text>
    </View>
  );
};

export default TermPrivacy;
