import React, {useCallback, useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import {parseInteger, sanitizeIntegerInput} from '../data/sales';

interface SalesIntegerInputProps {
  value: number;
  onChange: (value: number) => void;
  compact?: boolean;
}

export function SalesIntegerInput({
  value,
  onChange,
  compact = false,
}: SalesIntegerInputProps) {
  const {isTablet, fontSize} = useResponsive();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const bodyFont = compact ? fontSize.small : fontSize.body;
  const inputHeight = compact ? (isTablet ? 40 : 36) : 44;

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

  const handleFocus = useCallback(() => {
    setDraft('');
    setIsEditing(true);
  }, []);

  const handleChangeText = useCallback(
    (text: string) => {
      const sanitized = sanitizeIntegerInput(text);
      if (sanitized === null) {
        return;
      }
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
      return;
    }
    commitValue(parseInteger(draft));
  }, [commitValue, draft]);

  return (
    <View style={styles.wrap}>
      <TextInput
        value={isEditing ? draft : String(value)}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        keyboardType="number-pad"
        style={[
          styles.input,
          {
            fontSize: bodyFont,
            minHeight: inputHeight,
          },
        ]}
        textAlign="right"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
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
    width: '100%',
  },
});
