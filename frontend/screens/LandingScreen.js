// screens/LandingScreen.js

import React, { useRef } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Platform,
  findNodeHandle,
  UIManager,
} from 'react-native';

import Header from '../components/LandingPage/Header';
import SearchBar from '../components/LandingPage/SearchBar';
import AboutTravelMate from '../components/LandingPage/AboutTravelMate';
import AboutTravelMatePage from '../components/LandingPage/AboutTravelMatePage';
import TrendingItineraries from '../components/LandingPage/TrendingItineraries';
import WeatherSuggestions from '../components/LandingPage/WeatherSuggestions';
import TopEvents from '../components/LandingPage/TopEvents';  // ✅ CORRECT
import TopServiceProviders from '../components/LandingPage/TopServiceProviders';  // 🔥 NEW
import Footer from '../components/LandingPage/Footer';
import BottomNavBar from '../components/LandingPage/BottomNavBar';

const LandingScreen = () => {
  const scrollRef = useRef();

  const sectionRefs = {
    top: useRef(),
    about: useRef(),
    itineraries: useRef(),
    weather: useRef(),
    events: useRef(),
    services: useRef(),  // 🔥 NEW
    footer: useRef(),
  };

  const scrollToSection = (sectionId) => {
    if (Platform.OS === 'web') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const ref = sectionRefs[sectionId];
      if (ref?.current) {
        const nodeHandle = findNodeHandle(ref.current);
        if (nodeHandle) {
          UIManager.measure(nodeHandle, (_x, _y, _width, _height, _pageX, pageY) => {
            scrollRef.current?.scrollTo({ y: pageY - 100, animated: true });
          });
        }
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header onNavigate={scrollToSection} />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View ref={sectionRefs.top} nativeID="top" />

        <View style={{ paddingTop: Platform.OS === 'web' ? 100 : 0 }}>
          <SearchBar />

          <View ref={sectionRefs.about} nativeID="about-section">
            <AboutTravelMate />
          </View>

          {/* 🔥 1. Trending Itineraries */}
          <View ref={sectionRefs.itineraries} nativeID="itineraries">
            <TrendingItineraries />
          </View>

          {/* 🔥 2. Weather-Smart Suggestions */}
          <View ref={sectionRefs.weather} nativeID="weather-suggestions">
            <WeatherSuggestions />
          </View>

          {/* 🔥 3. Buzzing Events */}
          <View ref={sectionRefs.events} nativeID="events">
            <TopEvents />
          </View>

          {/* 🔥 4. Traveler-Approved Services (NEW) */}
          <View ref={sectionRefs.services} nativeID="services">
            <TopServiceProviders />
          </View>

          {/* 🔥 5. Footer */}
          <View ref={sectionRefs.footer} nativeID="footer-section">
            <Footer onScrollToTop={() => scrollToSection('top')} />
          </View>
        </View>
      </ScrollView>

      <BottomNavBar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  content: {
    paddingBottom: Platform.OS === 'web' ? 30 : 100,
  },
});

export default LandingScreen;