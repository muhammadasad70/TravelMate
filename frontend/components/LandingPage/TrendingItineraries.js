
// // components/TrendingItineraries.js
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
// import { useNavigation } from '@react-navigation/native';
// import { Ionicons } from '@expo/vector-icons';
// import AuthPromptModal from './AuthPromptModal';

// // 🔥 MOCK DATA
// const itineraries = [
//   { 
//     id: 1,
//     title: '2 Day Trip To Muree', 
//     city: 'Muree',
//     budget: 'Budget-friendly',
//     image: require('../../assets/muree.avif')
//   },
//   { 
//     id: 2,
//     title: '1 Day Trip To Islamabad', 
//     city: 'Islamabad',
//     budget: 'Budget-friendly',
//     image: require('../../assets/islamabad.webp')
//   },
//   { 
//     id: 3,
//     title: '2 Day Trip To Lahore', 
//     city: 'Lahore',
//     budget: 'Mid-range',
//     image: require('../../assets/lahore.webp')
//   },
//   { 
//     id: 4,
//     title: 'Day Trip To Azadkashmir', 
//     city: 'Muzaffarabad',
//     budget: 'Mid-range',
//     image: require('../../assets/swat.jpg')
//   },
//   { 
//     id: 5,
//     title: '3 Days Trip To Naran and Hunza', 
//     city: 'Naran & Kaghan',
//     budget: 'Luxury',
//     image: require('../../assets/naran_kagan.jpg')
//   },
//   { 
//     id: 6,
//     title: '5 Days Trip For Neelum Valley', 
//     city: 'Azadkashmir',
//     budget: 'Mid-range',
//     image: require('../../assets/nelam.jpg')
//   },
// ];

// const TrendingItineraries = () => {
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

//   const handlePress = () => setShowModal(true);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Trending Itineraries</Text>

//       <View style={styles.rowContainer}>
//         {!isMobile && showLeftArrow && (
//           <TouchableOpacity onPress={() => scrollBy('left')} style={styles.arrowLeft}>
//             <Ionicons name="chevron-back" size={24} color="#444" />
//           </TouchableOpacity>
//         )}

//         <ScrollView
//           horizontal
//           ref={scrollRef}
//           onScroll={handleScroll}
//           scrollEventThrottle={16}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.scrollContent}
//           onContentSizeChange={(w) => setContentWidth(w)}
//         >
//           {itineraries.map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               style={styles.card}
//               onPress={handlePress}
//             >
//               <View style={styles.imageWrapper}>
//                 <Image source={item.image} style={styles.image} />
//               </View>

//               <View style={styles.infoBox}>
//                 <Text style={styles.title} numberOfLines={2}>{item.title}</Text>

//                 <View style={styles.locationRow}>
//                   <Ionicons name="location-outline" size={14} color="#0F70F0" />
//                   <Text style={styles.location}>{item.city}</Text>
//                 </View>

//                 <View style={styles.metaRow}>
//                   <View style={styles.metaBadge}>
//                     <Ionicons name="cash-outline" size={12} color="#059669" />
//                     <Text style={styles.metaText}>{item.budget}</Text>
//                   </View>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {!isMobile && showRightArrow && (
//           <TouchableOpacity onPress={() => scrollBy('right')} style={styles.arrowRight}>
//             <Ionicons name="chevron-forward" size={24} color="#444" />
//           </TouchableOpacity>
//         )}
//       </View>

//       <AuthPromptModal
//         visible={showModal}
//         onClose={() => setShowModal(false)}
//         onContinue={() => {
//           setShowModal(false);
//           navigation.navigate('RoleSelection');
//         }}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     paddingVertical: 20,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//   },

//   heading: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },

//   rowContainer: {
//     position: 'relative',
//     width: '100%',
//     justifyContent: 'center',
//   },

//   scrollContent: {
//     paddingHorizontal: 16,
//   },

//   /* *************************************
//    * UPDATED CARD SIZE (MATCH WEATHER CARDS)
//    ************************************** */
//   card: {
//     width: 300,                 // 🔥 EXACT MATCH with WeatherSuggestions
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

//   imageWrapper: {
//     width: '100%',
//     height: 160,               // 🔥 SAME AS WeatherSuggestions
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },

//   infoBox: {
//     padding: 16,               // 🔥 MATCHED padding
//   },

//   title: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#0F172A',
//     marginBottom: 6,
//   },

//   locationRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     marginBottom: 10,
//   },

//   location: {
//     fontSize: 13,
//     color: '#0F70F0',
//     fontWeight: '600',
//   },

//   metaRow: {
//     flexDirection: 'row',
//     gap: 6,
//     flexWrap: 'wrap',
//   },

//   metaBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     backgroundColor: '#ECFDF5',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//   },

//   metaText: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: '#059669',
//   },

//   arrowLeft: {
//     position: 'absolute',
//     left: 4,
//     top: '40%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     padding: 8,
//     borderRadius: 20,
//   },

//   arrowRight: {
//     position: 'absolute',
//     right: 4,
//     top: '40%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     padding: 8,
//     borderRadius: 20,
//   },
// });

// export default TrendingItineraries;

// components/TrendingItineraries.js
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

// 🔥 same demo data
const itineraries = [
  { id: 1, title: "2 Day Trip To Muree", city: "Muree", budget: "Budget-friendly", image: require("../../assets/muree.avif") },
  { id: 2, title: "1 Day Trip To Islamabad", city: "Islamabad", budget: "Budget-friendly", image: require("../../assets/islamabad.webp") },
  { id: 3, title: "2 Day Trip To Lahore", city: "Lahore", budget: "Mid-range", image: require("../../assets/lahore.webp") },
  { id: 4, title: "Day Trip To Azadkashmir", city: "Muzaffarabad", budget: "Mid-range", image: require("../../assets/swat.jpg") },
  { id: 5, title: "3 Days Trip To Naran and Hunza", city: "Naran & Kaghan", budget: "Luxury", image: require("../../assets/naran_kagan.jpg") },
  { id: 6, title: "5 Days Trip For Neelum Valley", city: "Azadkashmir", budget: "Mid-range", image: require("../../assets/nelam.jpg") },
];

const TrendingItineraries = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  // ✅ EXACTLY same sizing logic as DashboardItineraries
  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = 120;

  const [showModal, setShowModal] = useState(false);

  const handleCardPress = () => {
    setShowModal(true);
  };

  return (
    <View style={styles.container}>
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
              style={[styles.card, { width: CARD_WIDTH }]}
              onPress={handleCardPress}
            >
              <Image
                source={item.image}
                style={[styles.image, { height: IMAGE_HEIGHT }]}
              />

              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={2}>
                  {item.title}
                </Text>

                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color="#0F70F0" />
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

      {/* Auth modal */}
      <AuthPromptModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onContinue={() => navigation.navigate("RoleSelection")}
      />
    </View>
  );
};

/* =================== SAME CARD STYLE AS DASHBOARD =================== */
const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  rowContainer: {
    width: "100%", // ✅ important for web scrolling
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

  image: {
    width: "100%",
    resizeMode: "cover",
  },

  infoBox: {
    padding: 10,
  },

  title: {
    fontSize: 14,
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

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#059669",
  },
});

export default TrendingItineraries;
