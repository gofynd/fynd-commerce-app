import React from 'react';
import {render, act} from '@testing-library/react-native';
import {View, Text} from 'react-native';
import {FpiProvider, FpiContext} from '../../shared/providers/fpi-provider';
import {FpiProviderProps} from '../../app/types/fpi-provider.type';
import Logger from '../../shared/utils/logger';
import {mockFPIClient} from '../test-utils';

describe('FpiProvider', () => {
  const mockLogger = Logger as jest.Mocked<typeof Logger>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test component to consume the context
  const TestConsumer: React.FC = () => {
    const {fpi} = React.useContext(FpiContext);
    return (
      <View testID="fpi-consumer">
        <Text>{fpi ? 'FPI Available' : 'FPI Not Available'}</Text>
      </View>
    );
  };

  const renderWithProvider = (props: FpiProviderProps) => {
    return render(
      <FpiProvider {...props}>
        <TestConsumer />
      </FpiProvider>,
    );
  };

  describe('Initialization', () => {
    it('should initialize with null FPI client', () => {
      const {getByTestId} = renderWithProvider({
        fpiClient: null,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent(
        'FPI Not Available',
      );
      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'Initializing FPI Provider',
        {
          hasFpiClient: false,
          clientType: 'null',
        },
      );
    });

    it('should initialize with valid FPI client', () => {
      const {getByTestId} = renderWithProvider({
        fpiClient: mockFPIClient as any,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent('FPI Available');
      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'Initializing FPI Provider',
        {
          hasFpiClient: true,
          clientType: 'object',
        },
      );
    });

    it('should log provider rendering', () => {
      renderWithProvider({
        fpiClient: null,
        children: <TestConsumer />,
      });

      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'Rendering FPI Provider',
        {
          hasFpi: false,
          hasChildren: true,
        },
      );
    });
  });

  describe('Context Provision', () => {
    it('should provide FPI client through context', () => {
      const {getByTestId} = renderWithProvider({
        fpiClient: mockFPIClient as any,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent('FPI Available');
    });

    it('should provide null FPI client through context', () => {
      const {getByTestId} = renderWithProvider({
        fpiClient: null,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent(
        'FPI Not Available',
      );
    });

    it('should create context value with FPI client', () => {
      renderWithProvider({
        fpiClient: mockFPIClient as any,
        children: <TestConsumer />,
      });

      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'Creating context value',
        {
          hasFpi: true,
        },
      );
    });
  });

  describe('Prop Updates', () => {
    it('should update FPI client when prop changes', () => {
      const {getByTestId, rerender} = renderWithProvider({
        fpiClient: null,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent(
        'FPI Not Available',
      );

      // Update with valid client
      act(() => {
        rerender(
          <FpiProvider fpiClient={mockFPIClient as any}>
            <TestConsumer />
          </FpiProvider>,
        );
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent('FPI Available');
      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'FPI client prop changed',
        {
          newClient: true,
          clientType: 'object',
        },
      );
    });

    it('should update FPI client from valid to null', () => {
      const {getByTestId, rerender} = renderWithProvider({
        fpiClient: mockFPIClient as any,
        children: <TestConsumer />,
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent('FPI Available');

      // Update with null client
      act(() => {
        rerender(
          <FpiProvider fpiClient={null}>
            <TestConsumer />
          </FpiProvider>,
        );
      });

      expect(getByTestId('fpi-consumer')).toHaveTextContent(
        'FPI Not Available',
      );
      expect(mockLogger.debug).toHaveBeenCalledWith(
        'FpiProvider',
        'FPI client prop changed',
        {
          newClient: false,
          clientType: 'null',
        },
      );
    });
  });

  describe('Children Rendering', () => {
    it('should render children components', () => {
      const TestChild = () => (
        <View testID="test-child">
          <Text>Test Child</Text>
        </View>
      );

      const {getByTestId} = render(
        <FpiProvider fpiClient={null}>
          <TestChild />
        </FpiProvider>,
      );

      expect(getByTestId('test-child')).toBeTruthy();
      expect(getByTestId('test-child')).toHaveTextContent('Test Child');
    });

    it('should render multiple children', () => {
      const TestChild1 = () => (
        <View testID="child-1">
          <Text>Child 1</Text>
        </View>
      );
      const TestChild2 = () => (
        <View testID="child-2">
          <Text>Child 2</Text>
        </View>
      );

      const {getByTestId} = render(
        <FpiProvider fpiClient={null}>
          <TestChild1 />
          <TestChild2 />
        </FpiProvider>,
      );

      expect(getByTestId('child-1')).toBeTruthy();
      expect(getByTestId('child-2')).toBeTruthy();
      expect(getByTestId('child-1')).toHaveTextContent('Child 1');
      expect(getByTestId('child-2')).toHaveTextContent('Child 2');
    });
  });

  describe('Context Value Memoization', () => {
    it('should memoize context value to prevent unnecessary re-renders', () => {
      const {rerender} = renderWithProvider({
        fpiClient: mockFPIClient as any,
        children: <TestConsumer />,
      });

      const initialCallCount = mockLogger.debug.mock.calls.filter(
        call =>
          call[0] === 'FpiProvider' && call[1] === 'Creating context value',
      ).length;

      // Re-render with same props
      act(() => {
        rerender(
          <FpiProvider fpiClient={mockFPIClient as any}>
            <TestConsumer />
          </FpiProvider>,
        );
      });

      const finalCallCount = mockLogger.debug.mock.calls.filter(
        call =>
          call[0] === 'FpiProvider' && call[1] === 'Creating context value',
      ).length;

      // Context value should only be created once due to memoization
      expect(finalCallCount).toBe(initialCallCount);
    });
  });

  describe('Error Scenarios', () => {
    it('should handle undefined children gracefully', () => {
      expect(() => {
        render(<FpiProvider fpiClient={null} children={undefined as any} />);
      }).not.toThrow();
    });

    it('should handle null children gracefully', () => {
      expect(() => {
        render(<FpiProvider fpiClient={null} children={null} />);
      }).not.toThrow();
    });
  });

  describe('Integration with useFpi Hook', () => {
    it('should work with useFpi hook', () => {
      const {useFpi} = require('../../shared/hooks/use-fpi');

      const TestHookConsumer = () => {
        const {fpi} = useFpi();
        return (
          <View testID="hook-consumer">
            <Text>{fpi ? 'Hook FPI Available' : 'Hook FPI Not Available'}</Text>
          </View>
        );
      };

      const {getByTestId} = render(
        <FpiProvider fpiClient={mockFPIClient as any}>
          <TestHookConsumer />
        </FpiProvider>,
      );

      expect(getByTestId('hook-consumer')).toHaveTextContent(
        'Hook FPI Available',
      );
    });
  });
});
