import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Dimensions,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Menu, Search, Ticket, User, Home, Info, Trophy } from 'lucide-react-native';
import { theme } from '../theme';

const { width, height } = Dimensions.get('window');

export const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Menu color={theme.colors.primary} size={24} />
        </TouchableOpacity>
        <Text style={styles.logo}>CURATOR</Text>
        <TouchableOpacity style={styles.profileContainer}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100?u=curator' }} 
            style={styles.profileImage} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?q=80&w=1000&auto=format&fit=crop' }} 
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.overlay} />
          
          <View style={styles.heroContent}>
            {/* Badge */}
            <View style={styles.badge}>
              <View style={styles.badgeIcon}>
                <View style={styles.goldDot} />
              </View>
              <Text style={styles.badgeText}>LIMITED EXCLUSIVE</Text>
            </View>

            {/* Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.titleMain}>THE WORLD</Text>
              <Text style={styles.titleHighlight}>FINALS <Text style={styles.titleYear}>2026</Text></Text>
            </View>

            {/* Description */}
            <Text style={styles.description}>
              Experience history in the making. Secure your premium hospitality passes for the most anticipated match of the decade.
            </Text>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.primaryButton}>
                <Ticket color="#000" size={18} style={styles.buttonIcon} />
                <Text style={styles.primaryButtonText}>Get Tickets</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.secondaryButton}>
                <Text style={styles.secondaryButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Home color={theme.colors.primary} size={24} />
          <Text style={[styles.navText, { color: theme.colors.primary }]}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Search color={theme.colors.navInactive} size={24} />
          <Text style={styles.navText}>SEARCH</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ticket color={theme.colors.navInactive} size={24} />
          <Text style={styles.navText}>TICKETS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <User color={theme.colors.navInactive} size={24} />
          <Text style={styles.navText}>PROFILE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    height: 60,
  },
  logo: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  profileContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  heroContainer: {
    width: width,
    height: height * 0.75,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroContent: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,215,0,0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.3)',
    marginBottom: 20,
  },
  badgeIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255,215,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  goldDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accent,
  },
  badgeText: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  titleContainer: {
    marginBottom: 16,
  },
  titleMain: {
    color: theme.colors.text,
    fontSize: 48,
    fontWeight: '900',
    lineHeight: 48,
  },
  titleHighlight: {
    color: theme.colors.primary,
    fontSize: 48,
    fontWeight: '900',
    fontStyle: 'italic',
    lineHeight: 48,
  },
  titleYear: {
    color: theme.colors.text,
    fontStyle: 'normal',
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
  },
  buttonContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  secondaryButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#0A0A0A',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    color: theme.colors.navInactive,
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
