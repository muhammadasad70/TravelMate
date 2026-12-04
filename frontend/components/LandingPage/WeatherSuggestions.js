

// // components/LandingPage/WeatherSuggestions.js

// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   useWindowDimensions,
//   Platform,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useNavigation } from '@react-navigation/native';
// import AuthPromptModal from './AuthPromptModal';

// // 🌍 FINAL WEATHER-SMART SUGGESTIONS (UI only)
// const weatherItineraries = [
//   {
//     id: 1,
//     location: 'Hunza Valley',
//     title: 'Cool-Weather Hunza Cultural & Scenic Retreat',
//     description: 'Perfect for cool weather. Indoor museums + cloud-friendly viewpoints.',
//     budget: 'Luxury',
//     category: 'Cultural',
//     duration: '3 days',
//     locationColor: '#7C3AED',
//     image: require('../../assets/hunza.avif'),
//   },
//   {
//     id: 2,
//     location: 'Naran & Kaghan',
//     title: 'Clear Skies Naran Scenic Escape',
//     description: 'Enjoy lakes, viewpoints & clear sunny skies with backup indoor plans.',
//     budget: 'Mid-range',
//     category: 'Nature',
//     duration: '2 days',
//     locationColor: '#2563EB',
//     image: require('../../assets/naran.avif'),
//   },
//   {
//     id: 3,
//     location: 'Murree',
//     title: 'Fog-Friendly Murree Comfort Journey',
//     description: 'Indoor cafés + viewpoints adapted for foggy conditions.',
//     budget: 'Mid-range',
//     category: 'Comfort',
//     duration: '1 day',
//     locationColor: '#059669',
//     image: require('../../assets/muree.webp'),
//   },
//   {
//     id: 4,
//     location: 'Muzaffarabad',
//     title: 'Rain-Aware Muzaffarabad Expedition',
//     description: 'Avoid rainy weather with weather-smart indoor alternatives.',
//     budget: 'Budget-friendly',
//     category: 'Adventure',
//     duration: '2 days',
//     locationColor: '#DB2777',
//     image: require('../../assets/muzafarabad.jpg'),
//   },
//   {
//     id: 5,
//     location: 'Skardu',
//     title: 'Cold-Weather Skardu Mountain Experience',
//     description: 'For cold days — indoor cultural spots + scenic hotspots.',
//     budget: 'Luxury',
//     category: 'Adventure',
//     duration: '4 days',
//     locationColor: '#F59E0B',
//     image: require('../../assets/sakardu.avif'),
//   },
// ];

// const WeatherSuggestions = () => {
//   const navigation = useNavigation();
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
//   const isMobile = width < 768;

//   const [scrollX, setScrollX] = useState(0);
//   const [contentWidth, setContentWidth] = useState(0);
//   const [showLeftArrow, setShowLeftArrow] = useState(false);
//   const [showRightArrow, setShowRightArrow] = useState(true);
//   const [showModal, setShowModal] = useState(false);

//   const SCROLL_AMOUNT = 350;

//   const updateArrowVisibility = (x) => {
//     setScrollX(x);
//     setShowLeftArrow(x > 0);
//     setShowRightArrow(x < contentWidth - width);
//   };

//   const scrollBy = (direction) => {
//     const newX = direction === 'left' ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
//     scrollRef.current.scrollTo({ x: newX, animated: true });
//     updateArrowVisibility(newX);
//   };

//   const handleScroll = (event) => {
//     const x = event.nativeEvent.contentOffset.x;
//     updateArrowVisibility(x);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.headerContainer}>
//         <Ionicons name="partly-sunny-outline" size={28} color="#F59E0B" />
//         <Text style={styles.heading}>Weather-Smart Suggestions</Text>
//       </View>

//       <View style={styles.rowContainer}>
//         {!isMobile && showLeftArrow && (
//           <TouchableOpacity onPress={() => scrollBy('left')} style={styles.arrowLeft}>
//             <Ionicons name="chevron-back" size={26} color="#444" />
//           </TouchableOpacity>
//         )}

//         <ScrollView
//           horizontal
//           ref={scrollRef}
//           scrollEventThrottle={16}
//           onScroll={handleScroll}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.scrollContent}
//           onContentSizeChange={(w) => setContentWidth(w)}
//         >
//           {weatherItineraries.map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               style={styles.card}
//               onPress={() => setShowModal(true)}
//             >
//               {/* Image */}
//               <View style={styles.imageWrapper}>
//                 <Image source={item.image} style={styles.image} />

//                 {/* Gradient overlay */}
//                 <View style={styles.gradientOverlay} />

//                 {/* City Badge */}
//                 <View style={[styles.locationBadge, { backgroundColor: item.locationColor }]}>
//                   <Ionicons name="location-outline" size={12} color="#fff" />
//                   <Text style={styles.locationBadgeText}>{item.location}</Text>
//                 </View>

//                 {/* Saved Badge */}
//                 <View style={styles.savedBadge}>
//                   <Ionicons name="bookmark" size={14} color="#F59E0B" />
//                   <Text style={styles.savedText}>Saved</Text>
//                 </View>
//               </View>

//               {/* Content */}
//               <View style={styles.cardContent}>
//                 <Text style={styles.title} numberOfLines={2}>{item.title}</Text>

//                 <Text style={styles.description} numberOfLines={3}>{item.description}</Text>

//                 <View style={styles.metaRow}>
//                   <View style={styles.metaBadge}>
//                     <Ionicons name="cash-outline" size={12} color="#059669" />
//                     <Text style={styles.metaText}>{item.budget}</Text>
//                   </View>

//                   <View style={styles.metaBadge}>
//                     <Ionicons name="compass-outline" size={12} color="#DC2626" />
//                     <Text style={styles.metaText}>{item.category}</Text>
//                   </View>

//                   <View style={styles.metaBadge}>
//                     <Ionicons name="time-outline" size={12} color="#64748B" />
//                     <Text style={styles.metaText}>{item.duration}</Text>
//                   </View>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {!isMobile && showRightArrow && (
//           <TouchableOpacity onPress={() => scrollBy('right')} style={styles.arrowRight}>
//             <Ionicons name="chevron-forward" size={26} color="#444" />
//           </TouchableOpacity>
//         )}
//       </View>

//       {/* Auth Modal */}
//       <AuthPromptModal
//         visible={showModal}
//         onClose={() => setShowModal(false)}
//         onContinue={() => navigation.navigate('RoleSelection')}
//       />
//     </View>
//   );
// };

// /* ===================== STYLES ===================== */
// const styles = StyleSheet.create({
//   container: { paddingVertical: 30, backgroundColor: '#F9FAFB', alignItems: 'center' },

//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     marginBottom: 10,
//   },

//   heading: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#000F21',
//   },

//   rowContainer: { position: 'relative', width: '100%', justifyContent: 'center' },

//   scrollContent: { paddingHorizontal: 16 },

//   card: {
//     width: 300,
//     marginHorizontal: 10,
//     backgroundColor: '#fff',
//     borderRadius: 18,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//     shadowColor: '#000',
//     shadowOpacity: 0.12,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 4,
//   },

//   imageWrapper: { position: 'relative', width: '100%', height: 160 },

//   image: { width: '100%', height: '100%', resizeMode: 'cover' },

//   gradientOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.25)',
//   },

//   locationBadge: {
//     position: 'absolute',
//     top: 10,
//     left: 12,
//     flexDirection: 'row',
//     gap: 6,
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     borderRadius: 12,
//   },

//   locationBadgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },

//   savedBadge: {
//     position: 'absolute',
//     top: 10,
//     right: 12,
//     backgroundColor: '#FEF3C7',
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#FCD34D',
//     flexDirection: 'row',
//     gap: 4,
//     alignItems: 'center',
//   },

//   savedText: { color: '#B45309', fontWeight: '700', fontSize: 11 },

//   cardContent: { padding: 16 },

//   title: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#0F172A' },

//   description: { fontSize: 13, color: '#64748B', marginBottom: 12 },

//   metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },

//   metaBadge: {
//     flexDirection: 'row',
//     gap: 4,
//     backgroundColor: '#F1F5F9',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//   },

//   metaText: { fontSize: 11, fontWeight: '600', color: '#475569' },

//   arrowLeft: {
//     position: 'absolute',
//     left: 4,
//     top: '40%',
//     zIndex: 5,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     padding: 8,
//     borderRadius: 20,
//   },

//   arrowRight: {
//     position: 'absolute',
//     right: 4,
//     top: '40%',
//     zIndex: 5,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     padding: 8,
//     borderRadius: 20,
//   },
// });

// export default WeatherSuggestions;

// components/LandingPage/WeatherSuggestions.js

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AuthPromptModal from "./AuthPromptModal";

// 🌍 WEATHER-SMART SUGGESTIONS
const weatherItineraries = [
  {
    id: 1,
    location: "Hunza Valley",
    title: "Cool-Weather Hunza Cultural & Scenic Retreat",
    description: "Perfect for cool weather. Indoor museums + cloud-friendly viewpoints.",
    budget: "Luxury",
    category: "Cultural",
    duration: "3 days",
    locationColor: "#7C3AED",
    image: require("../../assets/hunza.avif"),
  },
  {
    id: 2,
    location: "Naran & Kaghan",
    title: "Clear Skies Naran Scenic Escape",
    description: "Enjoy lakes, viewpoints & clear sunny skies with backup indoor plans.",
    budget: "Mid-range",
    category: "Nature",
    duration: "2 days",
    locationColor: "#2563EB",
    image: require("../../assets/naran.avif"),
  },
  {
    id: 3,
    location: "Murree",
    title: "Fog-Friendly Murree Comfort Journey",
    description: "Indoor cafés + viewpoints adapted for foggy conditions.",
    budget: "Mid-range",
    category: "Comfort",
    duration: "1 day",
    locationColor: "#059669",
    image: require("../../assets/muree.webp"),
  },
  {
    id: 4,
    location: "Muzaffarabad",
    title: "Rain-Aware Muzaffarabad Expedition",
    description: "Avoid rainy weather with weather-smart indoor alternatives.",
    budget: "Budget-friendly",
    category: "Adventure",
    duration: "2 days",
    locationColor: "#DB2777",
    image: require("../../assets/muzafarabad.jpg"),
  },
  {
    id: 5,
    location: "Skardu",
    title: "Cold-Weather Skardu Mountain Experience",
    description: "For cold days — indoor cultural spots + scenic hotspots.",
    budget: "Luxury",
    category: "Adventure",
    duration: "4 days",
    locationColor: "#F59E0B",
    image: require("../../assets/sakardu.avif"),
  },
  {
    id: 6,
    location: "Hunza Valley",
    title: "Cool-Weather Hunza Cultural & Scenic Retreat",
    description: "Perfect for cool weather. Indoor museums + cloud-friendly viewpoints.",
    budget: "Luxury",
    category: "Cultural",
    duration: "2 days",
    locationColor: "#7C3AED",
    image: require("../../assets/hunza.avif"),
  },
];

const WeatherSuggestions = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  // 👇 match sizing style with dashboard-ish compact cards
  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = 120;

  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Ionicons name="partly-sunny-outline" size={24} color="#F59E0B" />
        <Text style={styles.heading}>Weather-Smart Suggestions</Text>
      </View>

      <View style={styles.rowContainer}>
        <ScrollView
          horizontal
          ref={scrollRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {weatherItineraries.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { width: CARD_WIDTH }]}
              onPress={() => setShowModal(true)}
            >
              {/* Image */}
              <View style={{ position: "relative" }}>
                <Image
                  source={item.image}
                  style={[styles.image, { height: IMAGE_HEIGHT }]}
                />
                <View style={styles.gradientOverlay} />

                {/* Location badge */}
                <View
                  style={[
                    styles.locationBadge,
                    { backgroundColor: item.locationColor },
                  ]}
                >
                  <Ionicons name="location-outline" size={10} color="#fff" />
                  <Text style={styles.locationBadgeText}>{item.location}</Text>
                </View>

                {/* Saved */}
                <View style={styles.savedBadge}>
                  <Ionicons name="bookmark" size={12} color="#F59E0B" />
                  <Text style={styles.savedText}>Saved</Text>
                </View>
              </View>

              {/* Content */}
              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={2}>
                  {item.title}
                </Text>

                <Text style={styles.description} numberOfLines={3}>
                  {item.description}
                </Text>

                <View style={styles.metaRow}>
                  <View style={styles.metaBadge}>
                    <Ionicons name="cash-outline" size={10} color="#059669" />
                    <Text style={styles.metaText}>{item.budget}</Text>
                  </View>

                  <View style={styles.metaBadge}>
                    <Ionicons name="compass-outline" size={10} color="#DC2626" />
                    <Text style={styles.metaText}>{item.category}</Text>
                  </View>

                  <View style={styles.metaBadge}>
                    <Ionicons name="time-outline" size={10} color="#64748B" />
                    <Text style={styles.metaText}>{item.duration}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Auth modal */}
      <AuthPromptModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onContinue={() => navigation.navigate("RoleSelection")}
      />
    </View>
  );
};

/* ===================== STYLES ===================== */
const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
  },

  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000F21",
  },

  rowContainer: {
    width: "100%",
  },

  scrollContent: {
    paddingHorizontal: 12,
  },

  card: {
    marginHorizontal: 8,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
  },

  image: {
    width: "100%",
    resizeMode: "cover",
  },

  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.18)",
  },

  locationBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },

  locationBadgeText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "700",
  },

  savedBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#FCD34D",
  },

  savedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#B45309",
  },

  infoBox: {
    padding: 10,
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
    color: "#0F172A",
  },

  description: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 8,
  },

  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  metaBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },

  metaText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#475569",
  },
});

export default WeatherSuggestions;
