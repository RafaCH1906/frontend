import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import { Feather } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchable = styled(TouchableOpacity);

interface HeaderProps {
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  onThemeToggle?: () => void;
  currentTheme?: 'light' | 'dark';
}

export default function Header({ onLoginClick, onRegisterClick, onThemeToggle, currentTheme = 'light' }: HeaderProps) {
  return (
    <StyledView className="w-full bg-white border-b border-gray-200">
      <StyledView className="max-w-7xl mx-auto px-4 py-3 flex-row items-center justify-between">
        <StyledView className="flex-row items-center gap-3">
          <StyledView className="w-10 h-10 rounded-lg bg-primary items-center justify-center">
            <StyledText className="text-white font-bold">Q</StyledText>
          </StyledView>
          <StyledText className="text-xl font-bold text-black">QORIBET</StyledText>
        </StyledView>

        <StyledView className="flex-1 items-center">
          <StyledText className="text-sm text-gray-500">Football Betting in Soles</StyledText>
        </StyledView>

        <StyledView className="flex-row items-center gap-2">
          <StyledTouchable onPress={onThemeToggle} className="p-2">
            <Feather name={currentTheme === 'light' ? 'moon' : 'sun'} size={20} color="#000" />
          </StyledTouchable>

          <StyledTouchable onPress={onLoginClick} className="px-3 py-1 border border-gray-300 rounded-md">
            <StyledText className="text-sm text-black">Login</StyledText>
          </StyledTouchable>

          <StyledTouchable onPress={onRegisterClick} className="px-3 py-1 bg-blue-600 rounded-md">
            <StyledText className="text-sm text-white">Register</StyledText>
          </StyledTouchable>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
