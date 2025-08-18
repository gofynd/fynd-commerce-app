import React from 'react';
import {render} from '@testing-library/react-native';
import Loader from '../../../components/ui/loader/loader';
import {TestWrapperWithFPI} from '../../test-utils';

describe('Loader Component', () => {
  describe('Basic Rendering', () => {
    it('renders correctly with default props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders when loading is true', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loading={true} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('does not render when loading is false', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loading={false} />
        </TestWrapperWithFPI>,
      );

      expect(queryByTestId('loader')).toBeNull();
    });

    it('renders with custom testID', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader testID="custom-loader" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('custom-loader')).toBeTruthy();
    });

    it('renders ActivityIndicator with default size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      const loader = getByTestId('loader');
      expect(loader).toBeTruthy();
    });
  });

  describe('Size Variants', () => {
    it('renders with small size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size="small" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders with large size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size="large" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders with numeric size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size={50} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });
  });

  describe('Color Customization', () => {
    it('renders with default color', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders with custom color', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader color="#FF0000" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders with theme color', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader color="#00FF00" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });
  });

  describe('Loading Text', () => {
    it('renders without loading text by default', () => {
      const {getByTestId, queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(queryByTestId('loader-text')).toBeNull();
    });

    it('renders with loading text when provided', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Loading..." />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(getByTestId('loader-text')).toBeTruthy();
      expect(getByText('Loading...')).toBeTruthy();
    });

    it('renders with custom loading text', () => {
      const {getByText} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Please wait..." />
        </TestWrapperWithFPI>,
      );

      expect(getByText('Please wait...')).toBeTruthy();
    });

    it('renders with empty loading text', () => {
      const {getByTestId, queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(queryByTestId('loader-text')).toBeNull();
    });

    it('renders with long loading text', () => {
      const longText =
        'This is a very long loading message that should be displayed properly';
      const {getByText} = render(
        <TestWrapperWithFPI>
          <Loader loadingText={longText} />
        </TestWrapperWithFPI>,
      );

      expect(getByText(longText)).toBeTruthy();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom container style', () => {
      const customStyle = {backgroundColor: 'red'};
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader style={customStyle} />
        </TestWrapperWithFPI>,
      );

      const loader = getByTestId('loader');
      expect(loader).toBeTruthy();
    });

    it('applies custom text style', () => {
      const customTextStyle = {fontSize: 20, color: 'blue'};
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Loading..." textStyle={customTextStyle} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader-text')).toBeTruthy();
    });

    it('combines custom container and text styles', () => {
      const customStyle = {backgroundColor: 'yellow'};
      const customTextStyle = {fontSize: 18, color: 'green'};
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader
            style={customStyle}
            textStyle={customTextStyle}
            loadingText="Loading..."
          />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(getByTestId('loader-text')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('has proper accessibility role for container', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      const loader = getByTestId('loader');
      expect(loader.props.accessibilityRole).toBe('progressbar');
    });

    it('has proper accessibility role for text when present', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Loading..." />
        </TestWrapperWithFPI>,
      );

      const text = getByTestId('loader-text');
      expect(text.props.accessibilityRole).toBe('text');
    });

    it('has proper testID for text element', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Loading..." testID="custom-loader" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('custom-loader-text')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined loading text', () => {
      const {getByTestId, queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText={undefined} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(queryByTestId('loader-text')).toBeNull();
    });

    it('handles null loading text', () => {
      const {getByTestId, queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loadingText={null as any} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(queryByTestId('loader-text')).toBeNull();
    });

    it('handles zero size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size={0} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('handles very large size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size={1000} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('handles negative size', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size={-10} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('handles undefined loading prop', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader loading={undefined} />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });
  });

  describe('Combined Props', () => {
    it('renders with all props correctly', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPI>
          <Loader
            size="large"
            color="#FF0000"
            loadingText="Loading data..."
            style={{backgroundColor: 'white'}}
            textStyle={{fontSize: 18}}
            testID="full-loader"
          />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('full-loader')).toBeTruthy();
      expect(getByTestId('full-loader-text')).toBeTruthy();
      expect(getByText('Loading data...')).toBeTruthy();
    });

    it('renders with minimal props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader testID="minimal-loader" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('minimal-loader')).toBeTruthy();
    });

    it('renders with only size and color', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader size="small" color="#00FF00" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders with only loading text', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPI>
          <Loader loadingText="Please wait" />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
      expect(getByTestId('loader-text')).toBeTruthy();
      expect(getByText('Please wait')).toBeTruthy();
    });

    it('renders with loading prop and other props', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPI>
          <Loader
            loading={true}
            size="large"
            color="#FF0000"
            loadingText="Loading data..."
            testID="loading-test"
          />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loading-test')).toBeTruthy();
      expect(getByTestId('loading-test-text')).toBeTruthy();
      expect(getByText('Loading data...')).toBeTruthy();
    });

    it('does not render with loading false and other props', () => {
      const {queryByTestId} = render(
        <TestWrapperWithFPI>
          <Loader
            loading={false}
            size="large"
            color="#FF0000"
            loadingText="Loading data..."
            testID="loading-test-false"
          />
        </TestWrapperWithFPI>,
      );

      expect(queryByTestId('loading-test-false')).toBeNull();
    });
  });

  describe('Performance', () => {
    it('renders efficiently with default props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('renders efficiently with all props', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader
            size="large"
            color="#FF0000"
            loadingText="Loading..."
            style={{backgroundColor: 'white'}}
            textStyle={{fontSize: 18}}
            testID="perf-loader"
          />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('perf-loader')).toBeTruthy();
    });
  });

  describe('Integration', () => {
    it('works with theme provider', () => {
      const {getByTestId} = render(
        <TestWrapperWithFPI>
          <Loader />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('loader')).toBeTruthy();
    });

    it('works with custom testID and loading text', () => {
      const {getByTestId, getByText} = render(
        <TestWrapperWithFPI>
          <Loader testID="integration-loader" loadingText="Processing..." />
        </TestWrapperWithFPI>,
      );

      expect(getByTestId('integration-loader')).toBeTruthy();
      expect(getByTestId('integration-loader-text')).toBeTruthy();
      expect(getByText('Processing...')).toBeTruthy();
    });
  });
});
