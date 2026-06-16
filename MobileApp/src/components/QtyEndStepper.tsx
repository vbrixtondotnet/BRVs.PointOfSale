import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {IconButton} from 'react-native-paper';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

export interface QtyEndStepperHandle {
  flush: () => void;
}

interface QtyEndStepperProps {
  value: number;
  onChange: (value: number) => void;
  fontSize: number;
  compact?: boolean;
}

function parseQty(text: string): number {
  const parsed = parseInt(text, 10);
  return Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
}

export const QtyEndStepper = forwardRef<QtyEndStepperHandle, QtyEndStepperProps>(
  function QtyEndStepper({value, onChange, fontSize, compact = false}, ref) {
    const {isTablet, touchTarget} = useResponsive();
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState('');

    const buttonSize = compact
      ? isTablet
        ? 44
        : 36
      : isTablet
        ? touchTarget
        : touchTarget * 0.85;
    const iconSize = compact ? (isTablet ? 26 : 22) : isTablet ? 28 : 24;
    const inputMinHeight = compact
      ? isTablet
        ? 40
        : 36
      : isTablet
        ? 48
        : 44;
    const inputWidth = compact ? (isTablet ? 52 : 44) : isTablet ? 60 : 52;

    const commitValue = useCallback(
      (nextValue: number, endEditing = true) => {
        onChange(nextValue);
        if (endEditing) {
          setIsEditing(false);
          setDraft('');
        }
      },
      [onChange],
    );

    useImperativeHandle(
      ref,
      () => ({
        flush: () => {
          if (isEditing && draft.trim() !== '') {
            onChange(parseQty(draft));
          }
          setIsEditing(false);
          setDraft('');
        },
      }),
      [draft, isEditing, onChange],
    );

    const handleFocus = useCallback(() => {
      setDraft('');
      setIsEditing(true);
    }, []);

    const handleChangeText = useCallback(
      (text: string) => {
        if (text !== '' && !/^\d+$/.test(text)) {
          return;
        }
        setDraft(text);
        if (text !== '') {
          commitValue(parseQty(text), false);
        }
      },
      [commitValue],
    );

    const handleBlur = useCallback(() => {
      if (draft.trim() === '') {
        setIsEditing(false);
        return;
      }
      commitValue(parseQty(draft));
    }, [commitValue, draft]);

    const handleIncrement = useCallback(() => {
      const base = isEditing && draft !== '' ? parseQty(draft) : value;
      commitValue(base + 1);
    }, [commitValue, draft, isEditing, value]);

    const handleDecrement = useCallback(() => {
      const base = isEditing && draft !== '' ? parseQty(draft) : value;
      commitValue(Math.max(0, base - 1));
    }, [commitValue, draft, isEditing, value]);

    return (
      <View style={styles.container}>
        <IconButton
          icon="chevron-up"
          size={iconSize}
          iconColor={colors.primary}
          style={[styles.arrowButton, {width: buttonSize, height: buttonSize}]}
          onPress={handleIncrement}
          accessibilityLabel="Increase quantity"
        />
        <TextInput
          value={isEditing ? draft : String(value)}
          onChangeText={handleChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          keyboardType="number-pad"
          selectTextOnFocus
          style={[
            styles.input,
            {
              fontSize,
              minHeight: inputMinHeight,
              width: inputWidth,
            },
          ]}
        />
        <IconButton
          icon="chevron-down"
          size={iconSize}
          iconColor={colors.primary}
          style={[styles.arrowButton, {width: buttonSize, height: buttonSize}]}
          onPress={handleDecrement}
          accessibilityLabel="Decrease quantity"
        />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  arrowButton: {
    margin: 0,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
    textAlignVertical: 'center',
    marginHorizontal: 2,
    paddingHorizontal: 4,
    paddingVertical: 0,
  },
});
