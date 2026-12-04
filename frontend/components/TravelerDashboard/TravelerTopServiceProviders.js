// // components/TravelerDashboard/TravelerTopServiceProviders.js

// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   useWindowDimensions,
//   Platform,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useNavigation } from '@react-navigation/native';

// // 🔥 MOCK SERVICES DATA
// const services = [
//   {
//     id: 1,
//     title: 'Hunza Village Photo Walk + Apricot Drying (Hunza)',
//     location: 'Hunza',
//     duration: '3 hour(s)',
//     capacity: 'Up to 8',
//     price: 'Rs 0 / person',
//     category: 'Cultural Experience',
//     tags: ['walk', 'Heritage Walk'],
//   },
//   {
//     id: 2,
//     title: 'Hunza Village Home Meal & Stories',
//     location: 'Karimabad, Hunza',
//     duration: '2 hour(s)',
//     capacity: 'Up to 6',
//     price: 'Rs 16000 / person',
//     category: 'Cultural Experience',
//     tags: ['home_experience', 'Home Meal'],
//   },
//   {
//     id: 3,
//     title: 'Multan Blue-Pottery Glazing Class',
//     location: 'Multan',
//     duration: '0 hour(s)',
//     capacity: 'Up to 8',
//     price: 'Rs 4200 / person',
//     category: 'Cultural Experience',
//     tags: ['workshop', 'Craft'],
//   },
//   {
//     id: 4,
//     title: 'Rubab & Folk Rhythms: Intro Workshop',
//     location: 'Peshawar',
//     duration: '1.5 hour(s)',
//     capacity: 'Up to 5',
//     price: 'Rs 0 / person',
//     category: 'Cultural Experience',
//     tags: ['workshop', 'Music & Dance'],
//   },
//   {
//     id: 5,
//     title: 'Islamabad Heritage Corners Walk',
//     location: 'Islamabad',
//     duration: '2 hour(s)',
//     capacity: 'Up to 15',
//     price: 'Rs 0 / person',
//     category: 'Cultural Experience',
//     tags: ['walk', 'Heritage Walk'],
//   },
//   {
//     id: 6,
//     title: 'Home-Kitchen Biryani Class with Aunty Samina',
//     location: 'Karachi',
//     duration: '0 hour(s)',
//     capacity: 'Up to 6',
//     price: 'Rs 18000 / person',
//     category: 'Cultural Experience',
//     tags: ['home_experience', 'Cooking'],
//   },
// ];

// const TravelerTopServiceProviders = () => {
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
//   const navigation = useNavigation();
//   const isMobile = width < 768;

//   const [scrollX, setScrollX] = useState(0);
//   const [contentWidth, setContentWidth] = useState(0);
//   const [showLeftArrow, setShowLeftArrow] = useState(false);
//   const [showRightArrow, setShowRightArrow] = useState(true);

//   const SCROLL_AMOUNT = 300;

//   const updateArrowVisibility = (x) => {
//     setScrollX(x);
//     setShowLeftArrow(x > 0);
//     setShowRightArrow(x < contentWidth - width);
//   };

//   const scrollBy = (direction) => {
//     const newX = direction === 'left' ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
//     scrollRef.current?.scrollTo({ x: newX, animated: true });
//     updateArrowVisibility(newX);
//   };

//   const handleScroll = (event) => {
//     const x = event.nativeEvent.contentOffset.x;
//     updateArrowVisibility(x);
//   };

//   // 🔥 NO POPUP - Just log
//   const handlePress = (service) => {
//     console.log('Service clicked:', service.title);
//     // Future: navigation.navigate('ServiceDetail', { id: service.id });
//   };

//   const containerStyle = {
//     paddingVertical: 20,
//     paddingTop: Platform.OS === 'web' ? 100 : 20,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//   };

//   return (
//     <View style={containerStyle}>
//       <Text style={styles.heading}>Traveler-Approved Services</Text>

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
//           {services.map((service) => (
//             <TouchableOpacity
//               key={service.id}
//               style={styles.card}
//               onPress={() => handlePress(service)}
//             >
//               {/* Card Content Wrapper */}
//               <View style={styles.cardContent}>
//                 {/* Category Header */}
//                 <View style={styles.categoryHeader}>
//                   <Text style={styles.categoryText}>{service.category}</Text>
//                 </View>

//                 {/* Tags */}
//                 <View style={styles.tagsRow}>
//                   {service.tags.map((tag, idx) => (
//                     <View key={idx} style={styles.tag}>
//                       <Text style={styles.tagText}>{tag}</Text>
//                     </View>
//                   ))}
//                 </View>

//                 {/* Service Info */}
//                 <View style={styles.infoBox}>
//                   <Text style={styles.title} numberOfLines={2}>
//                     {service.title}
//                   </Text>

//                   <View style={styles.detailRow}>
//                     <Ionicons name="location-outline" size={12} color="#64748B" />
//                     <Text style={styles.detailText}>{service.location}</Text>
//                   </View>

//                   <View style={styles.detailRow}>
//                     <Ionicons name="time-outline" size={12} color="#64748B" />
//                     <Text style={styles.detailText}>{service.duration}</Text>
//                   </View>

//                   <View style={styles.detailRow}>
//                     <Ionicons name="people-outline" size={12} color="#64748B" />
//                     <Text style={styles.detailText}>{service.capacity}</Text>
//                   </View>

//                   <View style={styles.detailRow}>
//                     <Ionicons name="cash-outline" size={12} color="#10B981" />
//                     <Text style={styles.priceText}>{service.price}</Text>
//                   </View>

//                   {/* Action Buttons */}
//                   <View style={styles.actionsRow}>
//                     <TouchableOpacity style={styles.actionButton}>
//                       <Ionicons name="map-outline" size={14} color="#0F70F0" />
//                       <Text style={styles.actionText}>Map</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.actionButton}>
//                       <Ionicons name="eye-outline" size={14} color="#0F70F0" />
//                       <Text style={styles.actionText}>View</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//               </View>

//               {/* Book Button - Always at bottom */}
//               <TouchableOpacity style={styles.bookButton}>
//                 <Ionicons name="calendar-outline" size={16} color="#fff" />
//                 <Text style={styles.bookText}>Book</Text>
//               </TouchableOpacity>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {!isMobile && showRightArrow && (
//           <TouchableOpacity onPress={() => scrollBy('right')} style={styles.arrowRight}>
//             <Ionicons name="chevron-forward" size={24} color="#444" />
//           </TouchableOpacity>
//         )}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   heading: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     marginBottom: 30,
//   },
//   rowContainer: {
//     position: 'relative',
//     width: '100%',
//     justifyContent: 'center',
//   },
//   scrollContent: {
//     paddingHorizontal: 16,
//   },
//   card: {
//     width: 260,
//     height: 320,
//     marginHorizontal: 8,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     overflow: 'hidden',
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     flexDirection: 'column',
//   },
//   cardContent: {
//     flex: 1,
//   },
//   categoryHeader: {
//     backgroundColor: '#F1F5F9',
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E2E8F0',
//   },
//   categoryText: {
//     fontSize: 10,
//     fontWeight: '600',
//     color: '#0F172A',
//   },
//   tagsRow: {
//     flexDirection: 'row',
//     gap: 6,
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#FAFAFA',
//     flexWrap: 'wrap',
//   },
//   tag: {
//     backgroundColor: '#E0E7FF',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   tagText: {
//     fontSize: 9,
//     fontWeight: '600',
//     color: '#3730A3',
//   },
//   infoBox: {
//     padding: 10,
//     flex: 1,
//   },
//   title: {
//     fontSize: 12,
//     fontWeight: '700',
//     marginBottom: 6,
//     color: '#0F172A',
//     lineHeight: 14,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginBottom: 4,
//   },
//   detailText: {
//     fontSize: 10,
//     color: '#64748B',
//     flex: 1,
//   },
//   priceText: {
//     fontSize: 10,
//     color: '#10B981',
//     fontWeight: '600',
//     flex: 1,
//   },
//   actionsRow: {
//     flexDirection: 'row',
//     gap: 8,
//     marginTop: 6,
//     paddingTop: 6,
//     borderTopWidth: 1,
//     borderTopColor: '#E2E8F0',
//   },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     backgroundColor: '#F1F5F9',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//   },
//   actionText: {
//     fontSize: 10,
//     fontWeight: '600',
//     color: '#0F70F0',
//   },
//   bookButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 6,
//     backgroundColor: '#0EA5E9',
//     paddingVertical: 10,
//   },
//   bookText: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#fff',
//   },
//   arrowLeft: {
//     position: 'absolute',
//     left: 4,
//     top: '40%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     borderRadius: 16,
//     padding: 4,
//     elevation: 3,
//   },
//   arrowRight: {
//     position: 'absolute',
//     right: 4,
//     top: '40%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     borderRadius: 16,
//     padding: 4,
//     elevation: 3,
//   },
// });

// export default TravelerTopServiceProviders;


// components/TravelerDashboard/TravelerTopServiceProviders.js

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// TEMP IMAGES (use your real images later)
const serviceImages = {
  1: require("../../assets/hunza_food.jpeg"),
  2: require("../../assets/trad_food.jpeg"),
  3: require("../../assets/pottery_1.jpg"),
  4: require("../../assets/rub_ins.jpeg"),
  5: require("../../assets/islb.jpeg"),
  6: require("../../assets/cooking.jpeg"),
};

const services = [
  {
    id: 1,
    title: "Hunza Village Photo Walk + Apricot Drying",
    location: "Hunza",
    price: "Rs 0 / person",
    category: "Cultural Experience",
  },
  {
    id: 2,
    title: "Hunza Village Home Meal & Stories",
    location: "Karimabad, Hunza",
    price: "Rs 16000 / person",
    category: "Cultural Experience",
  },
  {
    id: 3,
    title: "Multan Blue-Pottery Glazing Class",
    location: "Multan",
    price: "Rs 4200 / person",
    category: "Cultural Experience",
  },
  {
    id: 4,
    title: "Rubab & Folk Rhythms: Intro Workshop",
    location: "Peshawar",
    price: "Rs 0 / person",
    category: "Cultural Experience",
  },
  {
    id: 5,
    title: "Islamabad Heritage Corners Walk",
    location: "Islamabad",
    price: "Rs 0 / person",
    category: "Cultural Experience",
  },
  {
    id: 6,
    title: "Home-Kitchen Biryani Class with Aunty Samina",
    location: "Karachi",
    price: "Rs 18000 / person",
    category: "Cultural Experience",
  },
];

const TravelerTopServiceProviders = () => {
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = 120;

  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  const SCROLL_AMOUNT = 340;

  const scrollBy = (direction) => {
    const newX = direction === "left" ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
    scrollRef.current?.scrollTo({ x: newX, animated: true });
    setScrollX(newX);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Traveler-Approved Services</Text>

      <View style={styles.rowContainer}>

        {/* LEFT ARROW */}
        {!isMobile && scrollX > 0 && (
          <TouchableOpacity style={styles.arrowLeft} onPress={() => scrollBy("left")}>
            <Ionicons name="chevron-back" size={24} color="#444" />
          </TouchableOpacity>
        )}

        <ScrollView
          horizontal
          ref={scrollRef}
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
          onContentSizeChange={(w) => setContentWidth(w)}
          contentContainerStyle={styles.scrollContent}
        >
          {services.map((service) => (
            <TouchableOpacity key={service.id} style={[styles.card, { width: CARD_WIDTH }]}>
              {/* IMAGE */}
              <View style={styles.imageWrapper}>
                <Image
                  source={serviceImages[service.id]}
                  style={[styles.image, { height: IMAGE_HEIGHT }]}
                />
                <View style={styles.overlay} />

                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{service.category}</Text>
                </View>
              </View>

              {/* TEXT CONTENT */}
              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={2}>
                  {service.title}
                </Text>

                <View style={styles.row}>
                  <Ionicons name="location-outline" size={12} color="#64748B" />
                  <Text style={styles.text}>{service.location}</Text>
                </View>

                <View style={styles.row}>
                  <Ionicons name="cash-outline" size={12} color="#10B981" />
                  <Text style={styles.priceText}>{service.price}</Text>
                </View>

                {/* Book Now */}
                <Text style={styles.bookSmall}>Book Now →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* RIGHT ARROW */}
        {!isMobile && scrollX < contentWidth - width - 80 && (
          <TouchableOpacity style={styles.arrowRight} onPress={() => scrollBy("right")}>
            <Ionicons name="chevron-forward" size={24} color="#444" />
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
};

/* ===================== STYLES ===================== */
const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === "web" ? 80 : 20,
    paddingBottom: 20,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  rowContainer: {
    width: "100%",
    position: "relative",
  },
  scrollContent: {
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginHorizontal: 10,
    elevation: 3,
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  categoryBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#2563EB",
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
  },
  infoBox: {
    padding: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  text: {
    fontSize: 11,
    color: "#475569",
  },
  priceText: {
    fontSize: 12,
    color: "#10B981",
    fontWeight: "700",
  },
  bookSmall: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    color: "#0EA5E9",
  },

  /* ARROWS */
  arrowLeft: {
    position: "absolute",
    left: 4,
    top: "40%",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  arrowRight: {
    position: "absolute",
    right: 4,
    top: "40%",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 20,
    zIndex: 10,
  },
});

export default TravelerTopServiceProviders;
