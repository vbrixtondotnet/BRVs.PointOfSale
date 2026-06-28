import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {getIntegerInputError, parseInteger, sanitizeIntegerInput} from '../data/sales';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';

interface SalesIntegerInputProps {
  value: number;
  onChange: (value: number) => void;
  compact?: boolean;
  width?: number;
}

export function SalesIntegerInput({
  value,
  onChange,
  compact = false,
  width,
}: SalesIntegerInputProps) {
  const {isTablet, fontSize, touchTarget} = useResponsive();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const bodyFont = compact ? fontSize.small : fontSize.body;
  const inputHeight = compact
    ? isTablet
      ? 40
      : 36
    : Math.max(44, touchTarget * 0.7);
  const inputWidth = width ?? (compact ? (isTablet ? 120 : 100) : undefined);

  const commitValue = useCallback(
    (nextValue: number, endEditing = true) => {
      onChange(nextValue);
      if (endEditing) {
        setIsEditing(false);
        setDraft('');
        setError(null);
      }
    },
    [onChange],
  );

  const handleFocus = useCallback(() => {
    setDraft('');
    setError(null);
    setIsEditing(true);
  }, []);

  const handleChangeText = useCallback(
    (text: string) => {
      const validationError = getIntegerInputError(text);
      if (validationError) {
        setError(validationError);
        return;
      }

      const sanitized = sanitizeIntegerInput(text);
      if (sanitized === null) {
        setError('Enter a valid whole number.');
        return;
      }

      setError(null);
      setDraft(sanitized);
      if (sanitized !== '') {
        commitValue(parseInteger(sanitized), false);
      }
    },
    [commitValue],
  );

  const handleBlur = useCallback(() => {
    if (draft.trim() === '') {
      setIsEditing(false);
      setError(null);
      return;
    }
    commitValue(parseInteger(draft));
  }, [commitValue, draft]);

  return (
    <View style={[styles.wrap, inputWidth ? {width: inputWidth} : styles.wrapFlex]}>
      <TextInput
        value={isEditing ? draft : String(value)}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        keyboardType="number-pad"
        style={[
          styles.input,
          error ? styles.inputError : null,
          {
            fontSize: bodyFont,
            minHeight: inputHeight,
          },
          inputWidth ? {width: inputWidth} : styles.inputFlex,
        ]}
        textAlign="right"
      />
      {error ? (
        <Text style={[styles.errorText, {fontSize: fontSize.small - 1}]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
  },
  wrapFlex: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    color: colors.text,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 0,
  },
  inputError: {
    borderColor: colors.error,
  },
  inputFlex: {
    width: '100%',
  },
  errorText: {
    color: colors.error,
    marginTop: 4,
    textAlign: 'right',
  },
});
