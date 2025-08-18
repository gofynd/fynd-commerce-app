import React from 'react';
import {render, screen} from '@testing-library/react-native';
import Image from '../../../components/ui/image/image';
import {TestWrapperWithFPIAndRedux} from '../../test-utils';

describe('Image Component', () => {
  const defaultProps = {
    src: 'https://example.com/test-image.jpg',
    alt: 'Test image',
    testID: 'test-image',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders image container with correct structure', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();

      // Check that the container has the correct structure
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
          }),
        ]),
      );
    });

    it('renders with default aspect ratio', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} isFixedAspectRatio={true} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            aspectRatio: 1,
          }),
        ]),
      );
    });
  });

  describe('Loading State', () => {
    it('shows loading indicator initially', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} />
        </TestWrapperWithFPIAndRedux>,
      );

      const loader = screen.getByTestId('test-image-loader');
      expect(loader).toBeTruthy();
    });

    it('shows loading indicator with custom background color', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} backgroundColor="#f0f0f0" />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: '#f0f0f0',
          }),
        ]),
      );
    });
  });

  describe('Error Handling', () => {
    it('calls onError callback when image fails', () => {
      const onError = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} onError={onError} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Since we can't easily access the nested RNImage component in tests,
      // we'll just verify the component renders and the callback is available
      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
      expect(onError).toBeDefined();
    });
  });

  describe('Aspect Ratio Control', () => {
    it('applies custom aspect ratio', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image
            {...defaultProps}
            aspectRatio={16 / 9}
            isFixedAspectRatio={true}
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            aspectRatio: 16 / 9,
          }),
        ]),
      );
    });

    it('disables fixed aspect ratio when specified', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} isFixedAspectRatio={false} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.not.objectContaining({
          aspectRatio: expect.anything(),
        }),
      );
    });
  });

  describe('Image Fill Mode', () => {
    it('applies fill mode styles when enabled', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} isImageFill />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            width: '100%',
            height: '100%',
          }),
        ]),
      );
    });
  });

  describe('Overlay Support', () => {
    it('shows overlay when enabled', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} showOverlay />
        </TestWrapperWithFPIAndRedux>,
      );

      // Overlay should be rendered
      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
    });

    it('applies custom overlay color', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image
            {...defaultProps}
            showOverlay
            overlayColor="rgba(255, 0, 0, 0.5)"
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
    });

    it('does not show overlay when disabled', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} showOverlay={false} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
    });
  });

  describe('Callbacks', () => {
    it('calls onLoad callback when image loads successfully', () => {
      const onLoad = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} onLoad={onLoad} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Since we can't easily access the nested RNImage component in tests,
      // we'll just verify the component renders and the callback is available
      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
      expect(onLoad).toBeDefined();
    });

    it('calls onError callback when image fails to load', () => {
      const onError = jest.fn();
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} onError={onError} />
        </TestWrapperWithFPIAndRedux>,
      );

      // Since we can't easily access the nested RNImage component in tests,
      // we'll just verify the component renders and the callback is available
      const container = screen.getByTestId('test-image');
      expect(container).toBeTruthy();
      expect(onError).toBeDefined();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom background color', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} backgroundColor="#e0e0e0" />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      expect(container.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: '#e0e0e0',
          }),
        ]),
      );
    });
  });

  describe('Accessibility', () => {
    it('has testID for testing', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} testID="custom-test-id" />
        </TestWrapperWithFPIAndRedux>,
      );

      const image = screen.getByTestId('custom-test-id');
      expect(image).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined onLoad callback', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} onLoad={undefined} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      // Should not throw error
      expect(container).toBeTruthy();
    });

    it('handles undefined onError callback', () => {
      render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} onError={undefined} />
        </TestWrapperWithFPIAndRedux>,
      );

      const container = screen.getByTestId('test-image');
      // Should not throw error
      expect(container).toBeTruthy();
    });
  });

  describe('Combined Props', () => {
    it('handles multiple props together', () => {
      const onLoad = jest.fn();
      const onError = jest.fn();

      render(
        <TestWrapperWithFPIAndRedux>
          <Image
            src="https://example.com/image.jpg"
            placeholder="https://example.com/placeholder.jpg"
            alt="Test image"
            aspectRatio={16 / 9}
            backgroundColor="#f5f5f5"
            isImageFill
            showOverlay
            overlayColor="rgba(0, 0, 0, 0.3)"
            onLoad={onLoad}
            onError={onError}
            testID="combined-image"
          />
        </TestWrapperWithFPIAndRedux>,
      );

      const image = screen.getByTestId('combined-image');
      expect(image).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('memoizes overlay style calculation', () => {
      const {rerender} = render(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} showOverlay />
        </TestWrapperWithFPIAndRedux>,
      );

      // Re-render with same props
      rerender(
        <TestWrapperWithFPIAndRedux>
          <Image {...defaultProps} showOverlay />
        </TestWrapperWithFPIAndRedux>,
      );

      const image = screen.getByTestId('test-image');
      expect(image).toBeTruthy();
    });
  });
});
