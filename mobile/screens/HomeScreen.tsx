import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import Header from '../components/Header';
import MatchCard from '../components/MatchCard';
import BetSlip from '../components/BetSlip';

const StyledView = styled(View);

const SAMPLE_MATCHES = [
  { id: 1, homeTeam: 'Alianza Lima', awayTeam: 'Universitario', time: '18:00', odds: { home: 1.8, draw: 3.2, away: 4.5 } },
  { id: 2, homeTeam: 'Sporting', awayTeam: 'Melgar', time: '20:00', odds: { home: 2.0, draw: 3.0, away: 3.6 } },
  { id: 3, homeTeam: 'Cusco FC', awayTeam: 'Binacional', time: '16:00', odds: { home: 1.6, draw: 3.5, away: 5.0 } },
];

export default function HomeScreen() {
  const [bets, setBets] = useState<any[]>([]);

  const handleAddBet = (bet: any) => {
    const exists = bets.some((b) => b.matchId === bet.matchId && b.type === bet.type && b.betType === bet.betType);
    if (!exists) {
      setBets((s) => [...s, { id: Date.now() + Math.random(), ...bet }]);
    }
  };

  const handleRemoveBet = (id: number) => {
    setBets((s) => s.filter((b) => b.id !== id));
  };

  return (
    <StyledView className="flex-1 bg-white">
      <Header />
      <StyledView className="flex-1">
        <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
          {SAMPLE_MATCHES.map((m) => (
            <MatchCard key={m.id} match={m} onAddBet={handleAddBet} selectedBets={bets} />
          ))}
        </ScrollView>

        <StyledView className="border-t">
          <BetSlip bets={bets} onRemoveBet={handleRemoveBet} />
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
