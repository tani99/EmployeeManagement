import { forwardRef } from 'react';
import { Button as TamaguiButton, ButtonProps as TamaguiButtonProps, Spinner } from '@tamagui/core';
import { styled } from '@tamagui/core';

const StyledButton = styled(TamaguiButton, {
  name: 'Button',
  borderRadius: '$md',
  fontWeight: '600',
  fontSize: '$4',
  height: 48,
  
  variants: {
    variant: {
      primary: {
        backgroundColor: '$primary',
        color: '$primaryForeground',
        hoverStyle: {
          backgroundColor: '$primaryDark',
        },
        pressStyle: {
          backgroundColor: '$primaryDark',
        },
      },
      secondary: {
        backgroundColor: '$secondary',
        color: '$secondaryForeground',
        hoverStyle: {
          backgroundColor: '$secondaryDark',
        },
        pressStyle: {
          backgroundColor: '$secondaryDark',
        },
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '$primary',
        color: '$primary',
        hoverStyle: {
          backgroundColor: '$primary',
          color: '$primaryForeground',
        },
        pressStyle: {
          backgroundColor: '$primary',
          color: '$primaryForeground',
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '$primary',
        hoverStyle: {
          backgroundColor: '$muted',
        },
        pressStyle: {
          backgroundColor: '$muted',
        },
      },
      danger: {
        backgroundColor: '$danger',
        color: '$dangerForeground',
        hoverStyle: {
          backgroundColor: '$dangerDark',
        },
        pressStyle: {
          backgroundColor: '$dangerDark',
        },
      },
    },
    size: {
      sm: {
        height: 36,
        paddingHorizontal: '$md',
        fontSize: '$3',
      },
      md: {
        height: 48,
        paddingHorizontal: '$lg',
        fontSize: '$4',
      },
      lg: {
        height: 56,
        paddingHorizontal: '$xl',
        fontSize: '$5',
      },
    },
    loading: {
      true: {
        opacity: 0.8,
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: 'none',
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export interface ButtonProps extends TamaguiButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<typeof TamaguiButton, ButtonProps>(
  ({ children, loading, disabled, ...props }, ref) => {
    return (
      <StyledButton
        ref={ref}
        disabled={disabled || loading}
        loading={loading}
        {...props}
      >
        {loading ? <Spinner size="small" color="currentColor" /> : children}
      </StyledButton>
    );
  }
);

Button.displayName = 'Button';