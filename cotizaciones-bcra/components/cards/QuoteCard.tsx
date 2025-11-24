import React from 'react';
import { View, Text } from 'react-native';
import { QuoteCardProps } from '../../types/quote';
import { formatCurrency, formatPercentage, getIconColor } from '../../utils/formatters';
import { cardStyles } from '../../styles/cardStyles';

export const QuoteCard = React.memo<QuoteCardProps>(({ 
  title, 
  subtitle, 
  value, 
  change, 
  icon: Icon, 
  id 
}) => {
  const percentage = formatPercentage(change);
  
  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.cardHeader}>
        <View style={cardStyles.titleSection}>
          {Icon && <Icon style={{ color: getIconColor(id) }} />}
          <Text style={cardStyles.cardTitle}>{title}</Text>
        </View>
        <View style={cardStyles.subtitleBadge}>
          <Text style={cardStyles.subtitleText}>{subtitle}</Text>
        </View>
      </View>
      <View style={cardStyles.cardContent}>
        <Text style={cardStyles.priceText}>{formatCurrency(value)}</Text>
        <View style={cardStyles.changeSection}>
          <Text style={cardStyles.changeLabel}>Variación 24h</Text>
          <Text style={[cardStyles.changeText, { color: percentage.color }]}>
            {percentage.text}
          </Text>
        </View>
      </View>
    </View>
  );
});