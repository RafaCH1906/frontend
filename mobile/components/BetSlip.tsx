import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledInput = styled(TextInput);
const StyledTouchable = styled(TouchableOpacity);
const StyledScroll = styled(ScrollView);

export default function BetSlip({ bets = [], onRemoveBet }: any) {
  const [stake, setStake] = useState('10');

  const handleQuickAmount = (amount: number) => {
    const current = parseFloat(stake) || 0;
    setStake(String(current + amount));
  };

  const totalOdds = bets.length > 0 ? bets.reduce((acc: number, b: any) => acc * b.odds, 1) : 0;
  const potentialWinnings = (parseFloat(stake) || 0) * totalOdds;

  const getTypeLabel = (bet: any) => {
    if (bet.label) return bet.label;
    switch (bet.type) {
      case 'home':
        return '1 (Home Win)';
      case 'draw':
        return 'X (Draw)';
      case 'away':
        return '2 (Away Win)';
      default:
        return bet.type;
    }
  };

  return (
    <StyledView className="p-3 border-l border-gray-200 bg-white h-full">
      <StyledText className="text-lg font-bold mb-2">My Bets</StyledText>

      {bets.length === 0 ? (
        <StyledView className="py-8">
          <StyledText className="text-gray-500">No bets selected yet</StyledText>
        </StyledView>
      ) : (
          <StyledScroll className="flex-1">
          {bets.map((bet: any) => (
            <StyledView key={bet.id} className="flex-row items-center justify-between p-2 mb-2 bg-gray-50 rounded">
              <StyledView className="flex-1">
                <StyledText className="text-xs text-gray-500">{bet.betType}</StyledText>
                <StyledText className="text-sm font-semibold">{bet.match}</StyledText>
                <StyledText className="text-sm">{getTypeLabel(bet)} @ {bet.odds.toFixed(2)}</StyledText>
              </StyledView>
              <StyledTouchable onPress={() => onRemoveBet?.(bet.id)} className="p-2">
                <StyledText className="text-red-500">Remove</StyledText>
              </StyledTouchable>
            </StyledView>
          ))}

          <StyledView className="p-3">
            <StyledText className="text-sm mb-1">Stake (Soles)</StyledText>
            <StyledInput
              value={stake}
              keyboardType="numeric"
              onChangeText={setStake}
              className="border p-2 rounded mb-2"
            />

            <StyledView className="flex-row justify-between mb-3">
              {[5,20,50,100].map((a) => (
                <StyledTouchable key={a} onPress={() => handleQuickAmount(a)} className="px-3 py-2 border rounded">
                  <StyledText className="text-sm">+{a}</StyledText>
                </StyledTouchable>
              ))}
            </StyledView>

            <StyledView className="bg-gray-100 p-3 rounded">
              <StyledView className="flex-row justify-between">
                <StyledText className="text-sm text-gray-500">Total Odds:</StyledText>
                <StyledText className="font-bold">{totalOdds.toFixed(2)}</StyledText>
              </StyledView>
              <StyledView className="flex-row justify-between">
                <StyledText className="text-sm text-gray-500">Stake:</StyledText>
                <StyledText className="font-semibold">S/ {(parseFloat(stake)||0).toFixed(2)}</StyledText>
              </StyledView>
              <StyledView className="flex-row justify-between mt-2">
                <StyledText className="font-semibold">Potential Win:</StyledText>
                <StyledText className="text-lg font-bold text-blue-600">S/ {potentialWinnings.toFixed(2)}</StyledText>
              </StyledView>
            </StyledView>

            <StyledTouchable disabled={bets.length===0 || (parseFloat(stake)||0)<=0} className="mt-3 p-3 bg-blue-600 rounded">
              <StyledText className="text-center text-white font-bold">Place Bet</StyledText>
            </StyledTouchable>
          </StyledView>
          </StyledScroll>
      )}
    </StyledView>
  );
}
