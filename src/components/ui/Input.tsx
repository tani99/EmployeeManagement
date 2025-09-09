import { forwardRef, useState } from 'react';
import { Input as TamaguiInput, InputProps as TamaguiInputProps, YStack, Text } from '@tamagui/core';
import { styled } from '@tamagui/core';

const StyledInput = styled(TamaguiInput, {
  name: 'Input',
  borderWidth: 1,
  borderColor: '$border',
  borderRadius: '$md',
  backgroundColor: '$input',
  color: '$foreground',
  fontSize: '$4',
  height: 48,
  paddingHorizontal: '$md',
  
  variants: {
    variant: {
      default: {
        borderColor: '$border',
        focusStyle: {
          borderColor: '$ring',
          borderWidth: 2,
        },
      },
      error: {
        borderColor: '$danger',
        focusStyle: {
          borderColor: '$danger',
          borderWidth: 2,
        },
      },
      success: {
        borderColor: '$success',
        focusStyle: {
          borderColor: '$success',
          borderWidth: 2,
        },
      },
    },
    size: {
      sm: {
        height: 36,
        fontSize: '$3',
        paddingHorizontal: '$sm',
      },
      md: {
        height: 48,
        fontSize: '$4',
        paddingHorizontal: '$md',
      },
      lg: {
        height: 56,
        fontSize: '$5',
        paddingHorizontal: '$lg',
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

const Label = styled(Text, {
  fontSize: '$3',
  fontWeight: '500',
  color: '$foreground',
  marginBottom: '$xs',
});

const ErrorText = styled(Text, {
  fontSize: '$2',
  color: '$danger',
  marginTop: '$xs',
});

const HelperText = styled(Text, {
  fontSize: '$2',
  color: '$mutedForeground',
  marginTop: '$xs',
});

export interface InputProps extends TamaguiInputProps {
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<typeof TamaguiInput, InputProps>(
  ({ label, error, helperText, variant, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    
    const inputVariant = error ? 'error' : variant || 'default';
    
    return (
      <YStack>
        {label && <Label>{label}</Label>}
        <StyledInput
          ref={ref}
          variant={inputVariant}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        {error && <ErrorText>{error}</ErrorText>}
        {helperText && !error && <HelperText>{helperText}</HelperText>}
      </YStack>
    );
  }
);

Input.displayName = 'Input';