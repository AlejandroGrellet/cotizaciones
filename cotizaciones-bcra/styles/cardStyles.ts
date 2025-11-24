import { StyleSheet } from 'react-native';

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  subtitleBadge: {
    backgroundColor: '#F3F4F6',
    borderColor: '#D1D5DB',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  subtitleText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  cardContent: {
    borderTopColor: '#F3F4F6',
    borderTopWidth: 1,
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  changeSection: {
    alignItems: 'flex-end',
  },
  changeLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pairedContent: {
    borderTopColor: '#F3F4F6',
    borderTopWidth: 1,
    paddingTop: 16,
    flexDirection: 'row',
  },
  priceColumn: {
    flex: 1,
  },
  priceColumnRight: {
    borderLeftColor: '#E5E7EB',
    borderLeftWidth: 1,
    paddingLeft: 16,
  },
  priceLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '300',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  priceValuePaired: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  changeTextSmall: {
    fontSize: 12,
    fontWeight: '600',
  },
});