import * as React from 'react';
import { View, ViewProps, StyleSheet, ViewStyle } from 'react-native';

export const CustomView: React.FC<ViewProps> = ({
  style,
  pointerEvents,
  ...props
}) => {
  const styleProp = StyleSheet.flatten([
    style as ViewStyle,
    pointerEvents ? { pointerEvents } : undefined,
  ]) as ViewStyle;

  return <View style={styleProp} {...props} />;
};

export default CustomView;
