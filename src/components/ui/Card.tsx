import { forwardRef } from 'react';
import { View, ViewProps } from '@tamagui/core';
import { styled } from '@tamagui/core';

const StyledCard = styled(View, {
  name: 'Card',
  backgroundColor: '$card',
  borderRadius: '$lg',
  borderWidth: 1,
  borderColor: '$border',
  padding: '$md',
  
  variants: {
    variant: {
      default: {
        backgroundColor: '$card',
        borderColor: '$border',
      },
      elevated: {
        backgroundColor: '$card',
        shadowColor: '$foreground',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      },
      outlined: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '$border',
      },
    },
    padding: {
      none: {
        padding: 0,
      },
      sm: {
        padding: '$sm',
      },
      md: {
        padding: '$md',
      },
      lg: {
        padding: '$lg',
      },
      xl: {
        padding: '$xl',
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'default',
    padding: 'md',
  },
});

export interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

export const Card = forwardRef<typeof View, CardProps>(
  ({ children, ...props }, ref) => {
    return (
      <StyledCard ref={ref} {...props}>
        {children}
      </StyledCard>
    );
  }
);

Card.displayName = 'Card';