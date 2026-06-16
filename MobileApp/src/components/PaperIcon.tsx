import React from 'react';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import type {ComponentProps} from 'react';

type IconName = ComponentProps<typeof MaterialDesignIcons>['name'];

type PaperIconProps = {
  name: IconName | string;
  color?: string;
  size: number;
  direction: 'rtl' | 'ltr';
  allowFontScaling?: boolean;
  testID?: string;
};

export function renderPaperIcon({
  name,
  color,
  size,
  direction,
  allowFontScaling,
  testID,
}: PaperIconProps) {
  return (
    <MaterialDesignIcons
      name={name as IconName}
      color={color}
      size={size}
      allowFontScaling={allowFontScaling}
      testID={testID}
      style={{
        transform: [{scaleX: direction === 'rtl' ? -1 : 1}],
        lineHeight: size,
      }}
    />
  );
}
