import React from 'react';
import { Text, StyleSheet } from 'react-native';

const iconStyles = StyleSheet.create({
  icon: {
    fontSize: 20,
  },
  zapIcon: {
    fontSize: 24,
    color: '#EAB308',
  },
  clockIcon: {
    fontSize: 16,
    color: '#9CA3AF',
    marginRight: 8,
  },
});

// --- React Native Icons (Using text emojis for simplicity) ---
export const DollarSign = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.icon, style]}>💵</Text>;

export const TrendingUp = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.icon, style]}>📈</Text>;

export const PiggyBank = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.icon, style]}>🐷</Text>;

export const Clock = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.clockIcon, style]}>🕐</Text>;

export const Banknote = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.icon, style]}>💰</Text>;

export const Landmark = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.icon, style]}>🏛️</Text>;

export const Zap = ({ style }: { style?: any }) => 
  <Text style={[iconStyles.zapIcon, style]}>⚡</Text>;