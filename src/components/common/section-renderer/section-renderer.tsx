import React, {Suspense, useEffect, useState} from 'react';
import {Dimensions, Platform, StyleSheet, View} from 'react-native';
import {sectionMap} from '../../../sections';
import {Loader} from '../../ui';
import {useFpi} from '../../../shared/hooks/use-fpi';
import {useSelector} from 'react-redux';
import {Section} from '../../../app/types/page.type';
import Logger from '../../../shared/utils/logger';

export default function SectionsRenderer({sections}: {sections: Section[]}) {
  const {fpi} = useFpi();
  const userData: any = useSelector(fpi.getters.USER_DATA);
  const isLoggedIn = userData?.user?.active;
  const isTablet = Dimensions.get('window').width >= 768;

  return (
    <View style={styles.container}>
      {sections.map((item, _index) => {
        const {anonymous: predicateAnonymous, authenticated: predicateAuth} =
          item?.predicate?.user || {};
        const {mobile, tablet} = item?.predicate?.screen || {};
        const {ios, android} = item?.predicate?.platform || {};

        // Early return if section doesn't exist
        if (!sectionMap.hasOwnProperty(item.name)) {
          return null;
        }

        // Check user authentication predicate
        const isUserPredicateValid =
          (!isLoggedIn && predicateAnonymous) || (isLoggedIn && predicateAuth);

        // Check screen size predicate
        const isScreenPredicateValid = (() => {
          // If mobile is specified, show on mobile devices
          if (mobile && !isTablet) {
            return true;
          }
          // If tablet is specified, show on tablet devices
          if (tablet && isTablet) {
            return true;
          }
          // If neither mobile nor tablet is specified, show on all devices
          if (!mobile && !tablet) {
            return true;
          }
          // If mobile is specified but we're on tablet, don't show
          if (mobile && isTablet) {
            return false;
          }
          // If tablet is specified but we're on mobile, don't show
          if (tablet && !isTablet) {
            return false;
          }
          return false;
        })();

        // Check platform predicate
        const currentPlatform = Platform.OS;
        const isPlatformPredicateValid = (() => {
          if (currentPlatform === 'ios' && ios === false) {
            return false;
          }
          if (currentPlatform === 'android' && android === false) {
            return false;
          }
          return true;
        })();

        if (
          !isPlatformPredicateValid ||
          !isScreenPredicateValid ||
          !isUserPredicateValid
        ) {
          return null;
        }

        return <SectionRenderer key={item.id} section={item} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export const SectionRenderer = ({section}: {section: Section}) => {
  const [SectionComponent, setSectionComponent] =
    useState<React.LazyExoticComponent<React.ComponentType<any>> | null>(null);

  useEffect(() => {
    const lazyComponent = sectionMap?.[section.name];
    if (lazyComponent) {
      setSectionComponent(() => lazyComponent);
    } else {
      Logger.warn('SectionRenderer', 'Section not found:', section.name);
    }
  }, [section.name]);

  if (!SectionComponent) {
    return <Loader />;
  }

  return (
    <Suspense fallback={<Loader />}>
      <SectionComponent {...section} />
    </Suspense>
  );
};
