import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Icon} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

export interface GridMenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  color?: string;
  onPress: () => void;
}

interface GridMenuProps {
  items: GridMenuItem[];
  layout?: 'grid' | 'vertical';
  centered?: boolean;
  maxCardWidth?: number;
}

export function GridMenu({
  items,
  layout = 'grid',
  centered = false,
  maxCardWidth,
}: GridMenuProps) {
  const {isTablet, spacing, fontSize, gridColumns} = useResponsive();
  const isVertical = layout === 'vertical';

  return (
    <View
      style={[
        isVertical ? styles.verticalStack : styles.grid,
        {
          gap: spacing,
          padding: isVertical ? 0 : spacing,
          maxWidth: isVertical && maxCardWidth ? maxCardWidth : undefined,
          alignSelf: isVertical && centered ? 'center' : undefined,
          width: isVertical && maxCardWidth ? '100%' : undefined,
        },
      ]}>
      {items.map(item => (
        <Pressable
          key={item.id}
          onPress={item.onPress}
          style={({pressed}) => [
            styles.card,
            isVertical && styles.verticalCard,
            {
              flex: isVertical ? undefined : 1,
              minWidth: isVertical ? '100%' : isTablet ? '45%' : '100%',
              maxWidth: isVertical
                ? '100%'
                : gridColumns === 1
                  ? '100%'
                  : '48%',
              padding: spacing,
              opacity: pressed ? 0.85 : 1,
              transform: [{scale: pressed ? 0.98 : 1}],
            },
          ]}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: item.color ?? colors.primary,
                width: isTablet ? 80 : 64,
                height: isTablet ? 80 : 64,
                marginBottom: isVertical ? 0 : 16,
                marginRight: isVertical ? spacing : 0,
              },
            ]}>
            <Icon source={item.icon} size={isTablet ? 40 : 32} color="#FFFFFF" />
          </View>
          <View style={isVertical ? styles.verticalTextWrap : undefined}>
            <Text
              style={[
                styles.title,
                {fontSize: fontSize.title},
                isVertical && styles.verticalTitle,
              ]}>
              {item.title}
            </Text>
            {item.subtitle ? (
              <Text
                style={[
                  styles.subtitle,
                  {fontSize: fontSize.body},
                  isVertical && styles.verticalSubtitle,
                ]}>
                {item.subtitle}
              </Text>
            ) : null}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  verticalStack: {
    width: '100%',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 6,
    minHeight: 180,
  },
  verticalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    minHeight: 140,
    width: '100%',
  },
  verticalTextWrap: {
    flex: 1,
  },
  verticalTitle: {
    textAlign: 'left',
  },
  verticalSubtitle: {
    textAlign: 'left',
  },
  iconCircle: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
});
