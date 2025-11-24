import React from 'react';
import { View, Text } from 'react-native';
import { PairedQuoteCardProps } from '../../types/quote';
import { formatCurrency, formatPercentage, getIconColor } from '../../utils/formatters';
import { cardStyles } from '../../styles/cardStyles';

export const PairedQuoteCard = React.memo<PairedQuoteCardProps>(({ 
  title, 
  subtitle, 
  compra, 
  venta, 
  changeCompra, 
  changeVenta, 
  icon: Icon, 
  id 
}) => {
  const compraPercentage = formatPercentage(changeCompra);
  const ventaPercentage = formatPercentage(changeVenta);
  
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
      
      <View style={cardStyles.pairedContent}>
        {/* Columna Compra */}
        <View style={cardStyles.priceColumn}>
          <Text style={cardStyles.priceLabel}>COMPRA</Text>
          <Text style={cardStyles.priceValuePaired}>{formatCurrency(compra)}</Text>
          <Text style={[cardStyles.changeTextSmall, { color: compraPercentage.color }]}>
            {compraPercentage.text}
          </Text>
        </View>
        
        {/* Columna Venta */}
        <View style={[cardStyles.priceColumn, cardStyles.priceColumnRight]}>
          <Text style={cardStyles.priceLabel}>VENTA</Text>
          <Text style={cardStyles.priceValuePaired}>{formatCurrency(venta)}</Text>
          <Text style={[cardStyles.changeTextSmall, { color: ventaPercentage.color }]}>
            {ventaPercentage.text}
          </Text>
        </View>
      </View>
    </View>
  );
});