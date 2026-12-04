

// // components/TravelerDashboard/DashboardWeatherSuggestions.js

// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   useWindowDimensions,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// // 🌍 SAME WEATHER-SMART SUGGESTIONS (UI only – same as landing page)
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

// const DashboardWeatherSuggestions = () => {
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
//   const isMobile = width < 768;

//   const [scrollX, setScrollX] = useState(0);
//   const [contentWidth, setContentWidth] = useState(0);
//   const [showLeftArrow, setShowLeftArrow] = useState(false);
//   const [showRightArrow, setShowRightArrow] = useState(true);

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
//           showsHorizontalScrollIndicator={false}
//           onScroll={(e) => updateArrowVisibility(e.nativeEvent.contentOffset.x)}
//           scrollEventThrottle={16}
//           contentContainerStyle={styles.scrollContent}
//           onContentSizeChange={(w) => setContentWidth(w)}
//         >
//           {weatherItineraries.map((item) => (
//             <TouchableOpacity key={item.id} style={styles.card}>
//               {/* Image */}
//               <View style={styles.imageWrapper}>
//                 <Image source={item.image} style={styles.image} />
//                 <View style={styles.gradientOverlay} />

//                 {/* Location Badge */}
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

//               {/* CONTENT */}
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
//     </View>
//   );
// };

// /* ===================== STYLES ===================== */
// const styles = StyleSheet.create({
//   container: { paddingVertical: 20, backgroundColor: '#fff', alignItems: 'center', width: '100%' },

//   headerContainer: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },

//   heading: { fontSize: 24, fontWeight: 'bold', color: '#000F21' },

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

// export default DashboardWeatherSuggestions;

// components/TravelerDashboard/DashboardWeatherSuggestions.js

import React, { useRef } from "react";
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

// 🌍 Weather-smart suggestions (same data)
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
    description: "Enjoy lakes, viewpoints & sunny skies with backup indoor plans.",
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
    duration: "6 days",
    locationColor: "#7C3AED",
    image: require("../../assets/hunza.avif"),
  },
];

const DashboardWeatherSuggestions = () => {
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  // 🔥 EXACTLY SAME AS DashboardItineraries
  const CARD_WIDTH = isMobile ? 220 : 260;

  const handleCardPress = (item) => {
    console.log("Weather card clicked:", item.title);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Ionicons name="partly-sunny-outline" size={20} color="#F59E0B" />
        <Text style={styles.heading}>Weather-Smart Suggestions</Text>
      </View>

      {/* Same wrapper pattern as DashboardItineraries */}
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
              onPress={() => handleCardPress(item)}
            >
              {/* Image */}
              <View style={styles.imageWrapper}>
                <Image source={item.image} style={styles.image} />
              </View>

              {/* Content */}
              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>

                {/* Location row */}
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color="#0F70F0" />
                  <Text style={styles.location}>{item.location}</Text>
                </View>

                {/* Badges row */}
                <View style={styles.badgeRow}>
                  <View style={styles.badge}>
                    <Ionicons name="cash-outline" size={10} color="#059669" />
                    <Text style={styles.badgeText}>{item.budget}</Text>
                  </View>

                  <View style={styles.badge}>
                    <Ionicons name="compass-outline" size={10} color="#DC2626" />
                    <Text style={styles.badgeText}>{item.category}</Text>
                  </View>

                  <View style={styles.badge}>
                    <Ionicons name="time-outline" size={10} color="#64748B" />
                    <Text style={styles.badgeText}>{item.duration}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

/* ====== Styles matched to DashboardItineraries (compact) ====== */
const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    width: "100%",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
  },
  rowContainer: {
    width: "100%", // 🔥 important for horizontal scroll
  },
  scrollContent: {
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 8,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  imageWrapper: {
    width: "100%",
    height: 120, // 🔥 same as itineraries
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  infoBox: {
    padding: 10,
  },
  title: {
    fontSize: 14, // 🔥 compact
    fontWeight: "600",
    marginBottom: 4,
    color: "#222",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 4,
  },
  location: {
    fontSize: 12,
    color: "#0F70F0",
    fontWeight: "500",
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#475569",
  },
});

export default DashboardWeatherSuggestions;
