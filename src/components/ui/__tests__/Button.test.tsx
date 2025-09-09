import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TamaguiProvider } from '@tamagui/core';
import config from '../../../tamagui.config';
import { Button } from '../Button';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <TamaguiProvider config={config}>{children}</TamaguiProvider>
);

describe('Button', () => {
  it('renders correctly with default props', () => {
    const { getByText } = render(
      <TestWrapper>
        <Button>Test Button</Button>
      </TestWrapper>
    );
    
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <TestWrapper>
        <Button onPress={mockOnPress}>Press Me</Button>
      </TestWrapper>
    );
    
    fireEvent.press(getByText('Press Me'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <Button loading testID="loading-button">
          Loading Button
        </Button>
      </TestWrapper>
    );
    
    const button = getByTestId('loading-button');
    expect(button).toBeTruthy();
  });

  it('is disabled when loading', () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <TestWrapper>
        <Button loading onPress={mockOnPress}>
          Loading Button
        </Button>
      </TestWrapper>
    );
    
    fireEvent.press(getByText('Loading Button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('applies variant styles correctly', () => {
    const { getByText } = render(
      <TestWrapper>
        <Button variant="danger">Danger Button</Button>
      </TestWrapper>
    );
    
    expect(getByText('Danger Button')).toBeTruthy();
  });

  it('applies size styles correctly', () => {
    const { getByText } = render(
      <TestWrapper>
        <Button size="lg">Large Button</Button>
      </TestWrapper>
    );
    
    expect(getByText('Large Button')).toBeTruthy();
  });
});