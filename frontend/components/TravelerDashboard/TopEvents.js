// // components/TravelerDashboard/TopEvents.js

// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   useWindowDimensions,
//   Platform,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { Ionicons } from '@expo/vector-icons';

// // 🔥 UPDATED: Mock events with new structure
// const events = [
//   {
//     id: 1,
//     title: 'Quaid-e-Azam Birthday',
//     date: 'Fri, 25 Dec, 05:00',
//     location: 'Islamabad',
//     venue: 'Nationwide',
//     price: 'Free',
//     category: 'Holiday',
//     categoryColor: '#10B981',
//   },
//   {
//     id: 2,
//     title: 'Murree Winter Festival 2026',
//     date: 'Sun, 20 Dec, 15:00',
//     location: 'Murree',
//     venue: 'Mall Road Murree',
//     price: 'Free Entry, Paid Activities',
//     category: 'Festival',
//     categoryColor: '#F59E0B',
//   },
//   {
//     id: 3,
//     title: 'National Folk Festival (Lok Mela) 2026',
//     date: 'Thu, 15 Oct, 14:00',
//     location: 'Islamabad',
//     venue: 'Lok Virsa Museum',
//     price: 'Free Entry',
//     category: 'Cultural',
//     categoryColor: '#3B82F6',
//   },
//   {
//     id: 4,
//     title: 'Bridal Couture Week Lahore 2026',
//     date: 'Thu, 10 Sept, 22:00',
//     location: 'Lahore',
//     venue: 'Expo Centre Lahore',
//     price: 'PKR 5,000 - 25,000',
//     category: 'Fashion',
//     categoryColor: '#EC4899',
//   },
//   {
//     id: 5,
//     title: 'Swat Cultural Festival 2026',
//     date: 'Mon, 15 Jun, 16:00',
//     location: 'Swat Valley',
//     venue: 'Swat Valley Center',
//     price: 'PKR 500',
//     category: 'Cultural',
//     categoryColor: '#3B82F6',
//   },
//   {
//     id: 6,
//     title: 'Islamabad Literature Festival 2026',
//     date: 'Fri, 24 Apr, 15:00',
//     location: 'Islamabad',
//     venue: 'Pakistan National Council',
//     price: 'Free Entry',
//     category: 'Cultural',
//     categoryColor: '#3B82F6',
//   },
// ];

// const TopEvents = () => {
//   const navigation = useNavigation();
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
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
//   const handlePress = (event) => {
//     console.log('Event clicked:', event.title);
//     // Future: navigation.navigate('EventDetail', { id: event.id });
//   };

//   const containerStyle = {
//     paddingVertical: 20,
//     paddingTop: Platform.OS === 'web' ? 100 : 20,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//   };

//   return (
//     <View style={containerStyle}>
//       <Text style={styles.heading}>Buzzing Events</Text>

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
//           {events.map((event) => (
//             <TouchableOpacity
//               key={event.id}
//               style={styles.card}
//               onPress={() => handlePress(event)}
//             >
//               {/* Calendar Icon */}
//               <View style={styles.iconContainer}>
//                 <Ionicons name="calendar" size={40} color="#94A3B8" />
//               </View>

//               {/* Event Info */}
//               <View style={styles.infoBox}>
//                 <Text style={styles.title} numberOfLines={1}>
//                   {event.title}
//                 </Text>

//                 <View style={styles.detailRow}>
//                   <Ionicons name="time-outline" size={11} color="#64748B" />
//                   <Text style={styles.detailText} numberOfLines={1}>{event.date}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <Ionicons name="location-outline" size={11} color="#64748B" />
//                   <Text style={styles.detailText} numberOfLines={1}>{event.location}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <Ionicons name="business-outline" size={11} color="#64748B" />
//                   <Text style={styles.detailText} numberOfLines={1}>
//                     {event.venue}
//                   </Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <Ionicons name="pricetag-outline" size={11} color="#64748B" />
//                   <Text style={styles.detailText} numberOfLines={1}>{event.price}</Text>
//                 </View>

//                 {/* Category Badge */}
//                 <View style={styles.categoryBadge}>
//                   <View style={[styles.badge, { backgroundColor: event.categoryColor }]}>
//                     <Text style={styles.categoryText}>{event.category}</Text>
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
//     marginHorizontal: 8,
//     backgroundColor: '#F8FAFC',
//     borderRadius: 12,
//     overflow: 'hidden',
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },
//   iconContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 12,
//     backgroundColor: '#F1F5F9',
//   },
//   infoBox: {
//     padding: 8,
//   },
//   title: {
//     fontSize: 13,
//     fontWeight: '600',
//     marginBottom: 6,
//     color: '#0F172A',
//     lineHeight: 16,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     marginBottom: 4,
//   },
//   detailText: {
//     fontSize: 10,
//     color: '#64748B',
//     flex: 1,
//   },
//   categoryBadge: {
//     marginTop: 6,
//     paddingTop: 6,
//     borderTopWidth: 1,
//     borderTopColor: '#E2E8F0',
//   },
//   badge: {
//     alignSelf: 'flex-start',
//     paddingHorizontal: 7,
//     paddingVertical: 3,
//     borderRadius: 4,
//   },
//   categoryText: {
//     fontSize: 9,
//     fontWeight: '600',
//     color: '#fff',
//   },
//   arrowLeft: {
//     position: 'absolute',
//     left: 4,
//     top: '35%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     borderRadius: 16,
//     padding: 4,
//     elevation: 3,
//   },
//   arrowRight: {
//     position: 'absolute',
//     right: 4,
//     top: '35%',
//     zIndex: 10,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     borderRadius: 16,
//     padding: 4,
//     elevation: 3,
//   },
// });

// export default TopEvents;



// components/TravelerDashboard/TopEvents.js

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

// ⭐ EVENT IMAGES (Replace with real images later)
const eventImages = {
  1: require("../../assets/qaid.jpeg"),
  2: require("../../assets/murree_fes.jpeg"),
  3: require("../../assets/mela.jpeg"),
  4: require("../../assets/lahore_event.jpg"),
  5: require("../../assets/swat_fes.jpg"),
  6: require("../../assets/islb_fes.jpeg"),
};

// ⭐ EVENTS DATA
const events = [
  {
    id: 1,
    title: "Quaid-e-Azam Birthday",
    date: "Fri, 25 Dec, 05:00",
    location: "Islamabad",
    venue: "Nationwide",
    price: "Free",
    category: "Holiday",
    categoryColor: "#10B981",
  },
  {
    id: 2,
    title: "Murree Winter Festival 2026",
    date: "Sun, 20 Dec, 15:00",
    location: "Murree",
    venue: "Mall Road Murree",
    price: "Free Entry, Paid Activities",
    category: "Festival",
    categoryColor: "#F59E0B",
  },
  {
    id: 3,
    title: "National Folk Festival (Lok Mela) 2026",
    date: "Thu, 15 Oct, 14:00",
    location: "Islamabad",
    venue: "Lok Virsa Museum",
    price: "Free Entry",
    category: "Cultural",
    categoryColor: "#3B82F6",
  },
  {
    id: 4,
    title: "Bridal Couture Week Lahore 2026",
    date: "Thu, 10 Sept, 22:00",
    location: "Lahore",
    venue: "Expo Centre Lahore",
    price: "PKR 5,000 - 25,000",
    category: "Fashion",
    categoryColor: "#EC4899",
  },
  {
    id: 5,
    title: "Swat Cultural Festival 2026",
    date: "Mon, 15 Jun, 16:00",
    location: "Swat Valley",
    venue: "Swat Valley Center",
    price: "PKR 500",
    category: "Cultural",
    categoryColor: "#3B82F6",
  },
  {
    id: 6,
    title: "Islamabad Literature Festival 2026",
    date: "Fri, 24 Apr, 15:00",
    location: "Islamabad",
    venue: "PNCA",
    price: "Free Entry",
    category: "Cultural",
    categoryColor: "#3B82F6",
  },
];

const TopEvents = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = 120;
  const SCROLL_AMOUNT = 300;

  // Scroll states
  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  const showLeftArrow = scrollX > 0;
  const showRightArrow = scrollX < contentWidth - width - 10;

  const scrollBy = (dir) => {
    const newX = dir === "left" ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
    scrollRef.current?.scrollTo({ x: newX, animated: true });
    setScrollX(newX);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Buzzing Events</Text>

      <View style={styles.rowContainer}>
        {/* LEFT ARROW */}
        {!isMobile && showLeftArrow && (
          <TouchableOpacity style={styles.arrowLeft} onPress={() => scrollBy("left")}>
            <Ionicons name="chevron-back" size={26} color="#444" />
          </TouchableOpacity>
        )}

        {/* SCROLL VIEW */}
        <ScrollView
          horizontal
          ref={scrollRef}
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
          onContentSizeChange={(w) => setContentWidth(w)}
          contentContainerStyle={styles.scrollContent}
        >
          {events.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={[styles.card, { width: CARD_WIDTH }]}
              onPress={() => console.log("Event clicked:", event.title)}
            >
              {/* IMAGE HEADER */}
              <View style={styles.imageWrapper}>
                <Image
                  source={eventImages[event.id]}
                  style={[styles.image, { height: IMAGE_HEIGHT }]}
                />
                <View style={styles.gradientOverlay} />

                <View
                  style={[
                    styles.categoryBadge,
                    { backgroundColor: event.categoryColor },
                  ]}
                >
                  <Text style={styles.categoryText}>{event.category}</Text>
                </View>
              </View>

              {/* INFO */}
              <View style={styles.infoBox}>
                <Text style={styles.title} numberOfLines={2}>
                  {event.title}
                </Text>

                <View style={styles.row}>
                  <Ionicons name="time-outline" size={12} color="#64748B" />
                  <Text style={styles.text}>{event.date}</Text>
                </View>

                <View style={styles.row}>
                  <Ionicons name="location-outline" size={12} color="#64748B" />
                  <Text style={styles.text}>{event.location}</Text>
                </View>

                <View style={styles.row}>
                  <Ionicons name="business-outline" size={12} color="#64748B" />
                  <Text style={styles.text}>{event.venue}</Text>
                </View>

                <View style={styles.row}>
                  <Ionicons name="pricetag-outline" size={12} color="#64748B" />
                  <Text style={styles.text}>{event.price}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {!isMobile && showRightArrow && (
          <TouchableOpacity style={styles.arrowRight} onPress={() => scrollBy("right")}>
            <Ionicons name="chevron-forward" size={26} color="#444" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

/* ⭐ STYLES (SAME AS LANDING PAGE) */
const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingTop: Platform.OS === "web" ? 80 : 20,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  rowContainer: {
    width: "100%",
    position: "relative",
    justifyContent: "center",
  },

  scrollContent: {
    paddingHorizontal: 16,
  },

  card: {
    marginHorizontal: 10,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
  },

  imageWrapper: { position: "relative", width: "100%" },

  image: {
    width: "100%",
    resizeMode: "cover",
  },

  gradientOverlay: {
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
  },

  categoryText: {
    fontSize: 11,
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

export default TopEvents;
