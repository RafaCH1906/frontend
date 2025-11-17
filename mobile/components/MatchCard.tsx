import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import MatchDetailsModal from './MatchDetailsModal';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchable = styled(TouchableOpacity);

export default function MatchCard({ match, onAddBet, selectedBets }: any) {
  const [showDetails, setShowDetails] = useState(false);

  const isResultBetSelected = (type: string) =>
    selectedBets?.some((bet: any) => bet.matchId === match.id && bet.betType === 'result' && bet.type === type);

  const handleBet = (type: string) => {
    onAddBet?.({
      match: `${match.homeTeam} vs ${match.awayTeam}`,
      type,
      odds: match.odds[type],
      matchId: match.id,
      betType: 'result',
    });
  };

  return (
    <StyledView className="p-3 border-b border-gray-200">
      <StyledView className="mb-3">
        <StyledText className="text-sm text-gray-500">{match.time}</StyledText>
        <StyledView className="flex-row items-center justify-between mt-2">
          <StyledText className="font-semibold text-black">{match.homeTeam}</StyledText>
          <StyledText className="text-xs text-gray-500">vs</StyledText>
          <StyledText className="font-semibold text-black">{match.awayTeam}</StyledText>
        </StyledView>
      </StyledView>

      <StyledView className="flex-row justify-between mb-3">
        {(['home', 'draw', 'away'] as const).map((t) => (
          <StyledTouchable
            key={t}
            onPress={() => handleBet(t)}
            className={`flex-1 p-3 mx-1 rounded border ${isResultBetSelected(t) ? 'bg-blue-600' : 'bg-white'}`}
          >
            <StyledText className="text-xs text-gray-500">{t === 'home' ? '1' : t === 'draw' ? 'X' : '2'}</StyledText>
            <StyledText className="font-bold text-base">{match.odds[t].toFixed(2)}</StyledText>
          </StyledTouchable>
        ))}
      </StyledView>

      <StyledTouchable onPress={() => setShowDetails(true)} className="p-2">
        <StyledText className="text-sm text-blue-600 text-center">Goals, Cards, Corners & Shots</StyledText>
      </StyledTouchable>

      <MatchDetailsModal
        match={match}
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        onAddBet={onAddBet}
        selectedBets={selectedBets}
      />
    </StyledView>
  );
}
