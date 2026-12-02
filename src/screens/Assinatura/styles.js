import { StyleSheet } from 'react-native';
import { theme } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.colors.navy2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  headerTitle: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.navy,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#153A5D',
    padding: 16,
    gap: 8,
  },
  heroContent: {
    flex: 1,
    gap: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#183A3C',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: theme.colors.lime,
    fontSize: 11,
    fontWeight: 'bold',
  },
  heroTitle: {
    color: theme.colors.white,
    fontSize: 23,
    fontWeight: 'bold',
    lineHeight: 28,
  },
  heroDescription: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  mascot: {
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 90,
  },
  mascotLabel: {
    color: theme.colors.white,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  loading: {
    padding: 12,
  },
  errorCard: {
    backgroundColor: theme.colors.navy,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.line,
    padding: 16,
    gap: 10,
  },
  errorText: {
    color: theme.colors.red,
    fontSize: 14,
  },
  retryText: {
    color: theme.colors.lime,
    fontWeight: 'bold',
  },
  emptyText: {
    color: theme.colors.muted,
  },
  planCard: {
    backgroundColor: theme.colors.navy,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#153A5D',
    padding: 18,
    gap: 12,
  },
  featuredPlan: {
    borderColor: theme.colors.lime,
    borderWidth: 2,
  },
  planName: {
    color: theme.colors.muted,
    fontSize: 14,
    fontWeight: '600',
  },
  price: {
    color: theme.colors.white,
    fontSize: 30,
    fontWeight: '900',
  },
  pricePeriod: {
    fontSize: 16,
    fontWeight: '600',
  },
  planDescription: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  features: {
    gap: 10,
    marginVertical: 4,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    color: theme.colors.white,
    fontSize: 14,
    flex: 1,
  },
  planButton: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.lime,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
    minWidth: 108,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    backgroundColor: theme.colors.navy2,
  },
  planButtonText: {
    color: theme.colors.background,
    fontSize: 14,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: theme.colors.white,
  },
  disabledButton: {
    opacity: 0.7,
  },
});
