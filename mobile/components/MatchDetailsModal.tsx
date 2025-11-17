import React from 'react';
import { Modal, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import { Feather } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchable = styled(TouchableOpacity);

const BET_OPTIONS: any = {
  goals: {
    label: 'Total Goals',
    options: [
      { label: 'Under 2.5', odds: 1.5, value: 'under_2.5' },
      { label: 'Over 2.5', odds: 2.6, value: 'over_2.5' },
    ],
  },
  cards: {
    label: 'Total Cards',
    options: [
      { label: 'Under 3.5', odds: 1.6, value: 'under_3.5' },
      { label: 'Over 3.5', odds: 2.4, value: 'over_3.5' },
    ],
  },
  corners: {
    label: 'Total Corners',
    options: [
      { label: 'Under 8.5', odds: 1.55, value: 'under_8.5' },
      { label: 'Over 8.5', odds: 2.45, value: 'over_8.5' },
    ],
  },
  shots: {
    label: 'Total Shots',
    options: [
      { label: 'Under 12.5', odds: 1.5, value: 'under_12.5' },
      { label: 'Over 12.5', odds: 2.6, value: 'over_12.5' },
    ],
  },
};

export default function MatchDetailsModal({ match, isOpen, onClose, onAddBet, selectedBets }: any) {
  const isSpecialBetSelected = (betType: string, value: string) => {
    return selectedBets?.some((bet: any) => bet.matchId === match.id && bet.betType === betType && bet.type === value);
  };

  const handleAddBet = (category: string, option: any) => {
    onAddBet?.({
      match: `${match.homeTeam} vs ${match.awayTeam}`,
      type: option.value,
      label: `${BET_OPTIONS[category].label}: ${option.label}`,
      odds: option.odds,
      matchId: match.id,
      betType: category,
    });
  };

  return (
    <Modal visible={!!isOpen} animationType="slide" transparent>
      <StyledView className="flex-1 bg-black/50 justify-end">
        <StyledView className="bg-white rounded-t-lg max-h-[80%]">
          <StyledView className="flex-row justify-between items-center p-4 border-b">
            <StyledText className="text-lg font-bold">{match.homeTeam} vs {match.awayTeam}</StyledText>
            <StyledTouchable onPress={onClose} className="p-2">
              <Feather name="x" size={20} color="#000" />
            </StyledTouchable>
          </StyledView>

          <ScrollView contentContainerStyle={{ padding: 16 }}>
            {Object.keys(BET_OPTIONS).map((key) => (
              <StyledView key={key} className="mb-4">
                <StyledText className="text-base font-semibold mb-2">{BET_OPTIONS[key].label}</StyledText>
                <StyledView className="flex-row flex-wrap">
                  {BET_OPTIONS[key].options.map((opt: any) => (
                    <StyledTouchable
                      key={opt.value}
                      onPress={() => handleAddBet(key, opt)}
                      className="w-1/2 p-2"
                    >
                      <StyledView className={`p-3 rounded border ${isSpecialBetSelected(key, opt.value) ? 'bg-blue-600' : 'bg-white'}`}>
                        <StyledText className="text-sm">{opt.label}</StyledText>
                        <StyledText className="text-lg font-bold text-blue-600">{opt.odds.toFixed(2)}</StyledText>
                      </StyledView>
                    </StyledTouchable>
                  ))}
                </StyledView>
              </StyledView>
            ))}
          </ScrollView>

          <StyledView className="flex-row p-4 border-t">
            <StyledTouchable onPress={onClose} className="flex-1 mr-2 p-3 border rounded">
              <StyledText className="text-center">Close</StyledText>
            </StyledTouchable>
            <StyledTouchable onPress={onClose} className="flex-1 p-3 bg-blue-600 rounded">
              <StyledText className="text-center text-white">Done</StyledText>
            </StyledTouchable>
          </StyledView>
        </StyledView>
      </StyledView>
    </Modal>
  );
}
