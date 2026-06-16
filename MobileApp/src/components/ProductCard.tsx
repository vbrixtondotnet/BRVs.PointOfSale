import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {IconButton} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {Product} from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddStock: () => void;
  onRemoveStock: () => void;
}

export function ProductCard({
  product,
  onAddStock,
  onRemoveStock,
}: ProductCardProps) {
  const {isTablet, spacing, fontSize, touchTarget} = useResponsive();
  const stockColor =
    product.stock <= 10 ? colors.error : colors.accent;

  return (
    <View
      style={[
        styles.card,
        {
          padding: spacing,
          marginHorizontal: spacing,
          marginBottom: spacing,
        },
      ]}>
      <View style={styles.header}>
        <View style={styles.info}>
          <Text style={{fontSize: fontSize.title, fontWeight: '700'}}>
            {product.name}
          </Text>
          <Text
            style={{fontSize: fontSize.body, color: colors.textSecondary}}>
            {product.category} · ₱{product.price.toFixed(2)}
          </Text>
        </View>
        <View style={styles.stockBadge}>
          <Text
            style={{
              fontSize: fontSize.body,
              fontWeight: '700',
              color: stockColor,
            }}>
            {product.stock} in stock
          </Text>
        </View>
      </View>
      <View style={styles.actions}>
        <IconButton
          icon="minus-circle"
          iconColor={colors.primary}
          size={isTablet ? 36 : 28}
          style={{width: touchTarget, height: touchTarget}}
          onPress={onRemoveStock}
          disabled={product.stock <= 0} />
        <IconButton
          icon="plus-circle"
          iconColor={colors.accent}
          size={isTablet ? 36 : 28}
          style={{width: touchTarget, height: touchTarget}}
          onPress={onAddStock} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  info: {
    flex: 1,
  },
  stockBadge: {
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
});
