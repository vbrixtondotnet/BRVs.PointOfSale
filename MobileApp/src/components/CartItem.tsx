import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {IconButton} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface CartItemProps {
  name: string;
  price: number;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function CartItemRow({
  name,
  price,
  quantity,
  onIncrement,
  onDecrement,
}: CartItemProps) {
  const {spacing, fontSize, touchTarget, isTablet} = useResponsive();

  return (
    <View
      style={[
        styles.row,
        {
          padding: spacing,
          marginHorizontal: spacing,
          marginBottom: spacing / 2,
        },
      ]}>
      <View style={styles.details}>
        <Text style={{fontSize: fontSize.body, fontWeight: '600'}}>
          {name}
        </Text>
        <Text
          style={{color: colors.textSecondary, fontSize: fontSize.small}}>
          ₱{price.toFixed(2)} × {quantity}
        </Text>
      </View>
      <Text
        style={{
          fontSize: fontSize.body,
          fontWeight: '700',
          color: colors.primary,
          marginRight: spacing,
        }}>
        ₱{(price * quantity).toFixed(2)}
      </Text>
      <View style={styles.controls}>
        <IconButton
          icon="minus"
          size={isTablet ? 24 : 20}
          iconColor={colors.primary}
          style={{width: touchTarget, height: touchTarget}}
          onPress={onDecrement} />
        <Text style={{fontSize: fontSize.body, fontWeight: '700', minWidth: 28, textAlign: 'center'}}>
          {quantity}
        </Text>
        <IconButton
          icon="plus"
          size={isTablet ? 24 : 20}
          iconColor={colors.accent}
          style={{width: touchTarget, height: touchTarget}}
          onPress={onIncrement} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  details: {
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
