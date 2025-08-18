import React from 'react';
import {useSelector} from 'react-redux';
import {useFpi} from '../../shared/hooks/use-fpi';
import SectionRenderer from '../../components/common/section-renderer/section-renderer';
import Container from '../../components/ui/contianer/container';
import {Page} from '../../app/types/page.type';
import {SectionPageScreenProps} from './section-page.type';

export default function SectionPage({}: SectionPageScreenProps) {
  const {fpi} = useFpi();
  const page: Page = useSelector(fpi.getters.PAGE);

  return (
    <Container keyBoardAvoid scrollEnable showHeader>
      <SectionRenderer sections={page?.sections || []} />
    </Container>
  );
}
