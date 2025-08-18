import {ScrollViewProps, ViewStyle} from 'react-native';
import React from 'react';

/**
 * Container Component Props Interface
 *
 * Defines the props for the Container component, providing flexible layout options
 * for different use cases including scrolling, keyboard avoidance, and loading states.
 */
export interface ContainerProps {
  /** Enable scroll functionality for the container content */
  scrollEnable?: boolean;

  /** Custom styles for the main container */
  containerStyle?: ViewStyle;

  /** Props to pass to the ScrollView component */
  scrollProps?: ScrollViewProps;

  /** Child components to render inside the container */
  children?: React.ReactNode;

  /** Enable keyboard avoidance behavior */
  keyBoardAvoid?: boolean;

  /** Custom styles for the scroll container */
  containerScrollStyle?: ViewStyle;

  /** Custom styles for the keyboard avoiding view */
  keyBoardStyle?: ViewStyle;

  /** Show loading state with integrated loader */
  loading?: boolean;

  /** Test ID for testing purposes */
  testID?: string;

  /** Custom styles for the container */
  style?: ViewStyle;

  /** Show header */
  showHeader?: boolean;
}
