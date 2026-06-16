import React, {useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {IconButton} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface HeaderProps {
  title: string;
  showDate?: boolean;
  compact?: boolean;
}

export function Header({title, showDate = false, compact = false}: HeaderProps) {
  const navigation = useNavigation();
  const {fontSize, spacing, touchTarget} = useResponsive();
  const baseFontSize = Math.round(fontSize.headline / 2);
  const headerFontSize = compact
    ? Math.max(12, Math.round(baseFontSize * 0.5))
    : baseFontSize;
  const backSize = compact ? touchTarget * 0.7 : touchTarget;
  const canGoBack = navigation.canGoBack();

  const displayTitle = useMemo(() => {
    if (!showDate) {
      return title;
    }
    const dateLabel = new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return `${title} – ${dateLabel}`;
  }, [title, showDate]);

  return (
    <View
      style={[
        styles.header,
        {
          paddingHorizontal: spacing,
          paddingVertical: compact ? 4 : 8,
        },
      ]}>
      <View style={styles.row}>
        {canGoBack ? (
          <IconButton
            icon="arrow-left"
            iconColor={colors.primary}
            size={headerFontSize + 2}
            style={{width: backSize, height: backSize, margin: 0}}
            onPress={() => navigation.goBack()}
          />
        ) : null}
        <Text
          style={[
            styles.title,
            {fontSize: headerFontSize, flex: 1, lineHeight: headerFontSize * 1.25},
            canGoBack && styles.titleWithBack,
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}>
          {displayTitle}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.surface,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontWeight: '800',
    color: colors.primary,
  },
  titleWithBack: {
    marginLeft: -4,
  },
});
