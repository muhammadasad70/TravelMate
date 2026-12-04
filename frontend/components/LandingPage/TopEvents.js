
// // components/LandingPage/BuzzingEvents.js

// import React, { useRef, useState } from "react";
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   useWindowDimensions,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";
// import AuthPromptModal from "./AuthPromptModal";

// // ⭐ EVENT IMAGES (YOU CAN CHANGE THESE)
// const eventImages = {
//   1: require("../../assets/lahore_event.jpg"),
//   2: require("../../assets/lahore_event.jpg"),
//   3: require("../../assets/lahore_event.jpg"),
//   4: require("../../assets/lahore_event.jpg"),
//   5: require("../../assets/lahore_event.jpg"),
//   6: require("../../assets/lahore_event.jpg"),
// };

// // 🔥 EVENTS DATA
// const events = [
//   {
//     id: 1,
//     title: "Quaid-e-Azam Birthday",
//     date: "Fri, 25 Dec, 05:00",
//     location: "Islamabad",
//     venue: "Nationwide",
//     price: "Free",
//     category: "Holiday",
//     categoryColor: "#10B981",
//   },
//   {
//     id: 2,
//     title: "Murree Winter Festival 2026",
//     date: "Sun, 20 Dec, 15:00",
//     location: "Murree",
//     venue: "Mall Road Murree",
//     price: "Free Entry, Paid Activities",
//     category: "Festival",
//     categoryColor: "#F59E0B",
//   },
//   {
//     id: 3,
//     title: "National Folk Festival (Lok Mela) 2026",
//     date: "Thu, 15 Oct, 14:00",
//     location: "Islamabad",
//     venue: "Lok Virsa Museum",
//     price: "Free Entry",
//     category: "Cultural",
//     categoryColor: "#3B82F6",
//   },
//   {
//     id: 4,
//     title: "Bridal Couture Week Lahore 2026",
//     date: "Thu, 10 Sept, 22:00",
//     location: "Lahore",
//     venue: "Expo Centre Lahore",
//     price: "PKR 5,000 - 25,000",
//     category: "Fashion",
//     categoryColor: "#EC4899",
//   },
//   {
//     id: 5,
//     title: "Swat Cultural Festival 2026",
//     date: "Mon, 15 Jun, 16:00",
//     location: "Swat Valley",
//     venue: "Swat Valley Center",
//     price: "PKR 500",
//     category: "Cultural",
//     categoryColor: "#3B82F6",
//   },
//   {
//     id: 6,
//     title: "Islamabad Literature Festival 2026",
//     date: "Fri, 24 Apr, 15:00",
//     location: "Islamabad",
//     venue: "PNCA",
//     price: "Free Entry",
//     category: "Cultural",
//     categoryColor: "#3B82F6",
//   },
// ];

// const BuzzingEvents = () => {
//   const navigation = useNavigation();
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
//   const isMobile = width < 768;

//   // ⭐ EXACT SAME CARD SIZE AS ITINERARIES & WEATHER
//   const CARD_WIDTH = isMobile ? 220 : 260;
//   const IMAGE_HEIGHT = 120;

//   const [showModal, setShowModal] = useState(false);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Buzzing Events</Text>

//       <ScrollView
//         horizontal
//         ref={scrollRef}
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {events.map((event) => (
//           <TouchableOpacity
//             key={event.id}
//             style={[styles.card, { width: CARD_WIDTH }]}
//             onPress={() => setShowModal(true)}
//           >
//             {/* ⭐ IMAGE */}
//             <View style={{ position: "relative" }}>
//               <Image
//                 source={eventImages[event.id]}
//                 style={[styles.image, { height: IMAGE_HEIGHT }]}
//               />

//               <View style={styles.gradientOverlay} />

//               {/* Category Badge */}
//               <View
//                 style={[
//                   styles.categoryBadge,
//                   { backgroundColor: event.categoryColor },
//                 ]}
//               >
//                 <Text style={styles.categoryBadgeText}>{event.category}</Text>
//               </View>
//             </View>

//             {/* ⭐ CONTENT */}
//             <View style={styles.infoBox}>
//               <Text style={styles.title} numberOfLines={2}>
//                 {event.title}
//               </Text>

//               <View style={styles.row}>
//                 <Ionicons name="time-outline" size={12} color="#64748B" />
//                 <Text style={styles.text}>{event.date}</Text>
//               </View>

//               <View style={styles.row}>
//                 <Ionicons name="location-outline" size={12} color="#64748B" />
//                 <Text style={styles.text}>{event.location}</Text>
//               </View>

//               <View style={styles.row}>
//                 <Ionicons name="business-outline" size={12} color="#64748B" />
//                 <Text style={styles.text}>{event.venue}</Text>
//               </View>

//               <View style={styles.row}>
//                 <Ionicons name="pricetag-outline" size={12} color="#64748B" />
//                 <Text style={styles.text}>{event.price}</Text>
//               </View>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

//       {/* Login Prompt Modal */}
//       <AuthPromptModal
//         visible={showModal}
//         onClose={() => setShowModal(false)}
//         onContinue={() => navigation.navigate("RoleSelection")}
//       />
//     </View>
//   );
// };

// /* ===================== STYLES ===================== */
// const styles = StyleSheet.create({
//   container: {
//     paddingVertical: 20,
//     backgroundColor: "#fff",
//     alignItems: "center",
//   },

//   heading: {
//     fontSize: 26,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },

//   scrollContent: {
//     paddingHorizontal: 12,
//   },

//   card: {
//     marginHorizontal: 8,
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     overflow: "hidden",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     elevation: 3,
//   },

//   image: {
//     width: "100%",
//     resizeMode: "cover",
//   },

//   gradientOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: "rgba(0,0,0,0.25)",
//   },

//   categoryBadge: {
//     position: "absolute",
//     top: 8,
//     left: 8,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 8,
//   },

//   categoryBadgeText: {
//     fontSize: 11,
//     fontWeight: "700",
//     color: "#fff",
//   },

//   infoBox: {
//     padding: 10,
//   },

//   title: {
//     fontSize: 14,
//     fontWeight: "700",
//     marginBottom: 6,
//     color: "#0F172A",
//   },

//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 5,
//     marginBottom: 4,
//   },

//   text: {
//     fontSize: 11,
//     color: "#475569",
//     flexShrink: 1,
//   },
// });

// export default BuzzingEvents;


// components/LandingPage/BuzzingEvents.js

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

// ⭐ EVENT IMAGES
const eventImages = {
  1: require("../../assets/qaid.jpeg"),
  2: require("../../assets/murree_fes.jpeg"),
  3: require("../../assets/mela.jpeg"),
  4: require("../../assets/lahore_event.jpg"),
  5: require("../../assets/swat_fes.jpg"),
  6: require("../../assets/islb_fes.jpeg"),
};

// 🔥 EVENTS DATA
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

const BuzzingEvents = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = isMobile ? 120 : 130;

  const SCROLL_AMOUNT = 300;

  // Scroll state
  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  const showLeftArrow = scrollX > 0;
  const showRightArrow = scrollX < contentWidth - width - 10;

  const scrollBy = (direction) => {
    const newX =
      direction === "left" ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;

    scrollRef.current.scrollTo({ x: newX, animated: true });
    setScrollX(newX);
  };

  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Buzzing Events</Text>

      <View style={styles.rowContainer}>
        {/* LEFT ARROW (Desktop Only) */}
        {!isMobile && showLeftArrow && (
          <TouchableOpacity
            onPress={() => scrollBy("left")}
            style={styles.arrowLeft}
          >
            <Ionicons name="chevron-back" size={26} color="#444" />
          </TouchableOpacity>
        )}

        {/* MAIN SCROLLER */}
        <ScrollView
          horizontal
          ref={scrollRef}
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
          contentContainerStyle={styles.scrollContent}
          onContentSizeChange={(w) => setContentWidth(w)}
        >
          {events.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={[styles.card, { width: CARD_WIDTH }]}
              onPress={() => setShowModal(true)}
            >
              {/* IMAGE */}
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
                  <Text style={styles.categoryBadgeText}>
                    {event.category}
                  </Text>
                </View>
              </View>

              {/* DETAILS */}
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

        {/* RIGHT ARROW (Desktop Only) */}
        {!isMobile && showRightArrow && (
          <TouchableOpacity
            onPress={() => scrollBy("right")}
            style={styles.arrowRight}
          >
            <Ionicons name="chevron-forward" size={26} color="#444" />
          </TouchableOpacity>
        )}
      </View>

      {/* AUTH POPUP */}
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
    paddingVertical: 20,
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

  imageWrapper: {
    width: "100%",
    position: "relative",
  },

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
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  categoryBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
  },

  infoBox: {
    padding: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
    color: "#0F172A",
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
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 20,
  },

  arrowRight: {
    position: "absolute",
    right: 4,
    top: "40%",
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 20,
  },
});

export default BuzzingEvents;
