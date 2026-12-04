

// components/TravelerDashboard/DashboardItineraries.js

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// 🔥 MOCK DATA
const itineraries = [
  { id: 1, title: '2 Day Trip To Muree', city: 'Muree', budget: 'Budget-friendly', image: require('../../assets/muree.avif') },
  { id: 2, title: '1 Day Trip To Islamabad', city: 'Islamabad', budget: 'Budget-friendly', image: require('../../assets/islamabad.webp') },
  { id: 3, title: '2 Day Trip To Lahore', city: 'Lahore', budget: 'Mid-range', image: require('../../assets/lahore.webp') },
  { id: 4, title: 'Day Trip To Azadkashmir', city: 'Muzaffarabad', budget: 'Mid-range', image: require('../../assets/swat.jpg') },
  { id: 5, title: '3 Days Trip To Naran and Hunza', city: 'Naran & Kaghan', budget: 'Luxury', image: require('../../assets/naran_kagan.jpg') },
  { id: 6, title: '5 Days Trip For Neelum Valley', city: 'Azadkashmir', budget: 'Mid-range', image: require('../../assets/nelam.jpg') },
];

const DashboardItineraries = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const CARD_WIDTH = isMobile ? 220 : 260; // 🔥 Compact card width

  const handleCardPress = (item) => {
    console.log("Card clicked:", item.title);
  };

  const containerStyle = {
    paddingVertical: 20,
    paddingTop: Platform.OS === 'web' ? 100 : 20,
    backgroundColor: '#fff',
    alignItems: 'center',
  };

  return (
    <View style={containerStyle}>
      <Text style={styles.heading}>Trending Itineraries</Text>

      <View style={styles.rowContainer}>
        <ScrollView
          horizontal
          ref={scrollRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {itineraries.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { width: CARD_WIDTH }]} // 🔥 compact width
              onPress={() => handleCardPress(item)}
            >
              <Image source={item.image} style={styles.image} />

              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>

                <View style={styles.locationRow}>
                  <Ionicons name="location" size={12} color="#0F70F0" />
                  <Text style={styles.location}>{item.city}</Text>
                </View>

                <View style={styles.badge}>
                  <Ionicons name="cash-outline" size={10} color="#059669" />
                  <Text style={styles.badgeText}>{item.budget}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

/* =================== COMPACT STYLE =================== */
const styles = StyleSheet.create({
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  rowContainer: {
    width: '100%',
  },

  scrollContent: {
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  image: {
    width: '100%',
    height: 120, // 🔥 compact image size
    resizeMode: 'cover',
  },

  infoBox: {
    padding: 10, // 🔥 compact padding
  },

  title: {
    fontSize: 14, // 🔥 smaller
    fontWeight: '600',
    marginBottom: 4,
    color: '#222',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 4,
  },

  location: {
    fontSize: 12,
    color: '#0F70F0',
    fontWeight: '500',
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#059669',
  },
});

export default DashboardItineraries;
