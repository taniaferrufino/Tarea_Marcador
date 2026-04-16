import { useState } from 'react'
import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import FAB from './components/FAB'

export default function App() {
  const [teamAName] = useState('Equipo A')
  const [teamBName] = useState('Equipo B')
  const [teamAScore, setTeamAScore] = useState(0)
  const [teamBScore, setTeamBScore] = useState(0)

  const addGoalTeamA = () => setTeamAScore((prev) => prev + 1)
  const removeGoalTeamA = () => setTeamAScore((prev) => Math.max(0, prev - 1))

  const addGoalTeamB = () => setTeamBScore((prev) => prev + 1)
  const removeGoalTeamB = () => setTeamBScore((prev) => Math.max(0, prev - 1))

  const resetScoreboard = () => {
    setTeamAScore(0)
    setTeamBScore(0)
  }

  const teamAScoreColor =
    teamAScore === teamBScore ? '#374151' : teamAScore > teamBScore ? '#22c55e' : '#ef4444'
  const teamBScoreColor =
    teamAScore === teamBScore ? '#374151' : teamBScore > teamAScore ? '#22c55e' : '#ef4444'

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topPanel}>
          <Text style={styles.title}>Marcador de futbol</Text>
        </View>

        <View style={styles.cardsRow}>
          <View style={styles.teamBox}>
            <Text style={styles.teamName}>{teamAName}</Text>
            <Text style={[styles.score, { color: teamAScoreColor }]}>{teamAScore}</Text>
            <Text style={styles.goalLabel}>Goles</Text>

            <View style={styles.buttonsRow}>
              <FAB label="+1" onPress={addGoalTeamA} variant="primary" />
              <FAB label="-1" onPress={removeGoalTeamA} variant="danger" />
            </View>
          </View>

          <View style={styles.teamBox}>
            <Text style={styles.teamName}>{teamBName}</Text>
            <Text style={[styles.score, { color: teamBScoreColor }]}>{teamBScore}</Text>
            <Text style={styles.goalLabel}>Goles</Text>

            <View style={styles.buttonsRow}>
              <FAB label="+1" onPress={addGoalTeamB} variant="primary" />
              <FAB label="-1" onPress={removeGoalTeamB} variant="danger" />
            </View>
          </View>
        </View>

        <View style={styles.bottomPanel}>
          <FAB label="Reset" onPress={resetScoreboard} variant="neutral" />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#edf7ee',
  },
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
    gap: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '800',
    color: '#14532d',
  },
  topPanel: {
    alignItems: 'center',
  },
  bottomPanel: {
    alignItems: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  teamBox: {
    flex: 1,
    minWidth: 150,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#d1e7d3',
    alignItems: 'center',
  },
  teamName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  score: {
    fontSize: 56,
    fontWeight: '400',
    color: '#0f172a',
    marginBottom: 4,
  },
  goalLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
})