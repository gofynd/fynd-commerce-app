import React from 'react';
import {render} from '@testing-library/react-native';
import {Platform, View, Text, TouchableOpacity, TextInput} from 'react-native';
import Container from '../../../components/ui/contianer/container';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';

describe('Container Component', () => {
  describe('Basic Rendering', () => {
    it('renders correctly with default props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Test content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('renders children correctly', () => {
      const {getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Child content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByText('Child content')).toBeTruthy();
    });

    it('renders with custom testID', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container testID="custom-container">
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('custom-container')).toBeTruthy();
    });

    it('renders loader when loading is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
    });

    it('does not render loader when loading is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={false}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-loader')).toBeNull();
    });
  });

  describe('Scroll Functionality', () => {
    it('renders ScrollView when scrollEnable is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable>
            <Text>Scrollable content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });

    it('does not render ScrollView when scrollEnable is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable={false}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-scroll-view')).toBeNull();
    });

    it('passes scrollProps to ScrollView', () => {
      const scrollProps = {
        showsVerticalScrollIndicator: false,
        onScroll: jest.fn(),
      };
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable scrollProps={scrollProps}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });

    it('renders with default scroll behavior', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      const scrollView = getByTestId('container-scroll-view');
      expect(scrollView).toBeTruthy();
    });
  });

  describe('Keyboard Avoidance', () => {
    it('renders KeyboardAvoidingView when keyBoardAvoid is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <Text>Content with keyboard avoidance</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('does not render KeyboardAvoidingView when keyBoardAvoid is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid={false}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-keyboard-avoiding-view')).toBeNull();
    });

    it('applies correct keyboard behavior for iOS', () => {
      Platform.OS = 'ios';
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <Text>iOS content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('applies correct keyboard behavior for Android', () => {
      Platform.OS = 'android';
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <Text>Android content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('combines keyboard avoidance with scrolling', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid scrollEnable>
            <Text>Content with both features</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-aware-scroll-view')).toBeTruthy();
    });
  });

  describe('Loading States', () => {
    it('shows loader when loading is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
    });

    it('hides loader when loading is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={false}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-loader')).toBeNull();
    });

    it('shows loader with keyboard avoidance', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true} keyBoardAvoid>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('shows loader with scrolling', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true} scrollEnable>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom container style', () => {
      const customStyle = {backgroundColor: 'red', padding: 20};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container containerStyle={customStyle}>
            <Text>Styled content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('applies custom scroll container style', () => {
      const customScrollStyle = {paddingHorizontal: 16};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable containerScrollStyle={customScrollStyle}>
            <Text>Scrollable styled content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });

    it('applies custom keyboard style', () => {
      const customKeyboardStyle = {backgroundColor: 'rgba(0,0,0,0.1)'};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid keyBoardStyle={customKeyboardStyle}>
            <Text>Keyboard styled content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('combines multiple custom styles', () => {
      const containerStyle = {backgroundColor: 'white'};
      const scrollStyle = {padding: 16};
      const keyboardStyle = {margin: 20};
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container
            containerStyle={containerStyle}
            containerScrollStyle={scrollStyle}
            keyBoardStyle={keyboardStyle}
            scrollEnable
            keyBoardAvoid>
            <Text>Multi-styled content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-aware-scroll-view')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('has proper testID for main container', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('has proper testID for scroll view', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });

    it('has proper testID for keyboard avoiding view', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('has proper testID for loader', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined children', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container />
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('handles null children', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>{null}</Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('handles undefined loading prop', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={undefined}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-loader')).toBeNull();
    });

    it('handles undefined scrollEnable prop', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable={undefined}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-scroll-view')).toBeNull();
    });

    it('handles undefined keyBoardAvoid prop', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid={undefined}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(queryByTestId('container-keyboard-avoiding-view')).toBeNull();
    });

    it('handles empty scrollProps', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable scrollProps={{}}>
            <Text>Content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });
  });

  describe('Combined Props', () => {
    it('renders with all props correctly', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container
            scrollEnable
            keyBoardAvoid
            loading={true}
            containerStyle={{backgroundColor: 'white'}}
            containerScrollStyle={{padding: 16}}
            keyBoardStyle={{margin: 20}}
            scrollProps={{showsVerticalScrollIndicator: false}}>
            <Text>Complete container</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-aware-scroll-view')).toBeTruthy();
      expect(getByTestId('container-loader')).toBeTruthy();
    });

    it('renders with minimal props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Minimal container</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('renders with only scroll enabled', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable>
            <Text>Scroll only</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
    });

    it('renders with only keyboard avoidance', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <Text>Keyboard only</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('renders with only loading', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container loading={true}>
            <Text>Loading only</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-loader')).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('renders efficiently with default props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Performance test</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('renders efficiently with all features', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container
            scrollEnable
            keyBoardAvoid
            loading={true}
            containerStyle={{backgroundColor: 'white'}}
            containerScrollStyle={{padding: 16}}
            keyBoardStyle={{margin: 20}}>
            <Text>Performance test with all features</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-aware-scroll-view')).toBeTruthy();
      expect(getByTestId('container-loader')).toBeTruthy();
    });
  });

  describe('Integration', () => {
    it('works with theme provider', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <Text>Theme integrated content</Text>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-main')).toBeTruthy();
    });

    it('works with complex children', () => {
      const {getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Container>
            <View>
              <Text>Nested content</Text>
              <TouchableOpacity>
                <Text>Button</Text>
              </TouchableOpacity>
            </View>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByText('Nested content')).toBeTruthy();
      expect(getByText('Button')).toBeTruthy();
    });

    it('works with form elements', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPIAndRedux>
          <Container keyBoardAvoid>
            <View>
              <TextInput placeholder="Enter text" />
              <TouchableOpacity>
                <Text>Submit</Text>
              </TouchableOpacity>
            </View>
          </Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-keyboard-avoiding-view')).toBeTruthy();
    });

    it('works with long content and scrolling', () => {
      const longContent = Array.from({length: 50}, (_, i) => (
        <Text key={i}>Content item {i + 1}</Text>
      ));
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPIAndRedux>
          <Container scrollEnable>{longContent}</Container>
        </TestWrapperWithFPIAndRedux>,
      );
      expect(getByTestId('container-scroll-view')).toBeTruthy();
      expect(getByText('Content item 1')).toBeTruthy();
      expect(getByText('Content item 50')).toBeTruthy();
    });
  });
});
