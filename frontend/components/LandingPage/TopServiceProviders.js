
// // // // components/LandingPage/TopServiceProviders.js    

// // // import React, { useRef, useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   ScrollView,
// // //   useWindowDimensions,
// // // } from 'react-native';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { useNavigation } from '@react-navigation/native';
// // // import AuthPromptModal from './AuthPromptModal';

// // // // 🔥 MOCK SERVICES DATA
// // // const services = [
// // //   {
// // //     id: 1,
// // //     title: 'Hunza Village Photo Walk + Apricot Drying (Hunza)',
// // //     location: 'Hunza',
// // //     duration: '3 hour(s)',
// // //     capacity: 'Up to 8',
// // //     price: 'Rs 0 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['walk', 'Heritage Walk'],
// // //   },
// // //   {
// // //     id: 2,
// // //     title: 'Hunza Village Home Meal & Stories',
// // //     location: 'Karimabad, Hunza',
// // //     duration: '2 hour(s)',
// // //     capacity: 'Up to 6',
// // //     price: 'Rs 16000 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['home_experience', 'Home Meal'],
// // //   },
// // //   {
// // //     id: 3,
// // //     title: 'Multan Blue-Pottery Glazing Class',
// // //     location: 'Multan',
// // //     duration: '0 hour(s)',
// // //     capacity: 'Up to 8',
// // //     price: 'Rs 4200 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['workshop', 'Craft'],
// // //   },
// // //   {
// // //     id: 4,
// // //     title: 'Rubab & Folk Rhythms: Intro Workshop',
// // //     location: 'Peshawar',
// // //     duration: '1.5 hour(s)',
// // //     capacity: 'Up to 5',
// // //     price: 'Rs 0 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['workshop', 'Music & Dance'],
// // //   },
// // //   {
// // //     id: 5,
// // //     title: 'Islamabad Heritage Corners Walk',
// // //     location: 'Islamabad',
// // //     duration: '2 hour(s)',
// // //     capacity: 'Up to 15',
// // //     price: 'Rs 0 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['walk', 'Heritage Walk'],
// // //   },
// // //   {
// // //     id: 6,
// // //     title: 'Home-Kitchen Biryani Class with Aunty Samina',
// // //     location: 'Karachi',
// // //     duration: '0 hour(s)',
// // //     capacity: 'Up to 6',
// // //     price: 'Rs 18000 / person',
// // //     category: 'Cultural Experience',
// // //     tags: ['home_experience', 'Cooking'],
// // //   },
// // // ];

// // // const TopServiceProviders = () => {
// // //   const scrollRef = useRef();
// // //   const { width } = useWindowDimensions();
// // //   const navigation = useNavigation();
// // //   const isMobile = width < 768;

// // //   const [scrollX, setScrollX] = useState(0);
// // //   const [contentWidth, setContentWidth] = useState(0);
// // //   const [showLeftArrow, setShowLeftArrow] = useState(false);
// // //   const [showRightArrow, setShowRightArrow] = useState(true);
// // //   const [showModal, setShowModal] = useState(false);

// // //   const SCROLL_AMOUNT = 300;

// // //   const updateArrowVisibility = (x) => {
// // //     setScrollX(x);
// // //     setShowLeftArrow(x > 0);
// // //     setShowRightArrow(x < contentWidth - width);
// // //   };

// // //   const scrollBy = (direction) => {
// // //     const newX = direction === 'left' ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
// // //     scrollRef.current?.scrollTo({ x: newX, animated: true });
// // //     updateArrowVisibility(newX);
// // //   };

// // //   const handleScroll = (event) => {
// // //     const x = event.nativeEvent.contentOffset.x;
// // //     updateArrowVisibility(x);
// // //   };

// // //   const handlePress = () => {
// // //     setShowModal(true);
// // //   };

// // //   return (
// // //     <View style={styles.container}>
// // //       <Text style={styles.heading}>Traveler-Approved Services</Text>

// // //       <View style={styles.rowContainer}>
// // //         {!isMobile && showLeftArrow && (
// // //           <TouchableOpacity onPress={() => scrollBy('left')} style={styles.arrowLeft}>
// // //             <Ionicons name="chevron-back" size={24} color="#444" />
// // //           </TouchableOpacity>
// // //         )}

// // //         <ScrollView
// // //           horizontal
// // //           ref={scrollRef}
// // //           onScroll={handleScroll}
// // //           scrollEventThrottle={16}
// // //           showsHorizontalScrollIndicator={false}
// // //           contentContainerStyle={styles.scrollContent}
// // //           onContentSizeChange={(w) => setContentWidth(w)}
// // //         >
// // //           {services.map((service) => (
// // //             <TouchableOpacity
// // //               key={service.id}
// // //               style={styles.card}
// // //               onPress={handlePress}
// // //             >
// // //               {/* Category Header */}
// // //               <View style={styles.categoryHeader}>
// // //                 <Text style={styles.categoryText}>{service.category}</Text>
// // //               </View>

// // //               {/* Tags */}
// // //               <View style={styles.tagsRow}>
// // //                 {service.tags.map((tag, idx) => (
// // //                   <View key={idx} style={styles.tag}>
// // //                     <Text style={styles.tagText}>{tag}</Text>
// // //                   </View>
// // //                 ))}
// // //               </View>

// // //               {/* Service Info */}
// // //               <View style={styles.infoBox}>
// // //                 <Text style={styles.title} numberOfLines={2}>
// // //                   {service.title}
// // //                 </Text>

// // //                 <View style={styles.detailRow}>
// // //                   <Ionicons name="location-outline" size={11} color="#64748B" />
// // //                   <Text style={styles.detailText}>{service.location}</Text>
// // //                 </View>

// // //                 <View style={styles.detailRow}>
// // //                   <Ionicons name="time-outline" size={11} color="#64748B" />
// // //                   <Text style={styles.detailText}>{service.duration}</Text>
// // //                 </View>

// // //                 <View style={styles.detailRow}>
// // //                   <Ionicons name="people-outline" size={11} color="#64748B" />
// // //                   <Text style={styles.detailText}>{service.capacity}</Text>
// // //                 </View>

// // //                 <View style={styles.detailRow}>
// // //                   <Ionicons name="cash-outline" size={11} color="#10B981" />
// // //                   <Text style={styles.priceText}>{service.price}</Text>
// // //                 </View>

// // //                 {/* Action Buttons */}
// // //                 <View style={styles.actionsRow}>
// // //                   <TouchableOpacity style={styles.actionButton}>
// // //                     <Ionicons name="map-outline" size={12} color="#0F70F0" />
// // //                     <Text style={styles.actionText}>Map</Text>
// // //                   </TouchableOpacity>

// // //                   <TouchableOpacity style={styles.actionButton}>
// // //                     <Ionicons name="eye-outline" size={12} color="#0F70F0" />
// // //                     <Text style={styles.actionText}>View</Text>
// // //                   </TouchableOpacity>
// // //                 </View>
// // //               </View>

// // //               {/* Book Button */}
// // //               <TouchableOpacity style={styles.bookButton}>
// // //                 <Ionicons name="calendar-outline" size={14} color="#fff" />
// // //                 <Text style={styles.bookText}>Book</Text>
// // //               </TouchableOpacity>
// // //             </TouchableOpacity>
// // //           ))}
// // //         </ScrollView>

// // //         {!isMobile && showRightArrow && (
// // //           <TouchableOpacity onPress={() => scrollBy('right')} style={styles.arrowRight}>
// // //             <Ionicons name="chevron-forward" size={24} color="#444" />
// // //           </TouchableOpacity>
// // //         )}
// // //       </View>

// // //       <AuthPromptModal
// // //         visible={showModal}
// // //         onClose={() => setShowModal(false)}
// // //         onContinue={() => {
// // //           setShowModal(false);
// // //           navigation.navigate('RoleSelection');
// // //         }}
// // //       />
// // //     </View>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     paddingVertical: 20,
// // //     backgroundColor: '#fff',
// // //     alignItems: 'center',
// // //   },
// // //   heading: {
// // //     fontSize: 26,
// // //     fontWeight: 'bold',
// // //     marginBottom: 30,
// // //   },
// // //   rowContainer: {
// // //     position: 'relative',
// // //     width: '100%',
// // //     justifyContent: 'center',
// // //   },
// // //   scrollContent: {
// // //     paddingHorizontal: 16,
// // //   },
// // //   card: {
// // //     width: 260,
// // //     marginHorizontal: 8,
// // //     backgroundColor: '#fff',
// // //     borderRadius: 12,
// // //     overflow: 'hidden',
// // //     elevation: 2,
// // //     borderWidth: 1,
// // //     borderColor: '#E2E8F0',
// // //   },
// // //   categoryHeader: {
// // //     backgroundColor: '#F1F5F9',
// // //     paddingVertical: 5,              // 🔥 REDUCED: 6 → 5
// // //     paddingHorizontal: 8,             // 🔥 REDUCED: 10 → 8
// // //     borderBottomWidth: 1,
// // //     borderBottomColor: '#E2E8F0',
// // //   },
// // //   categoryText: {
// // //     fontSize: 9,                      // 🔥 REDUCED: 10 → 9
// // //     fontWeight: '600',
// // //     color: '#0F172A',
// // //   },
// // //   tagsRow: {
// // //     flexDirection: 'row',
// // //     gap: 5,                           // 🔥 REDUCED: 6 → 5
// // //     paddingHorizontal: 8,             // 🔥 REDUCED: 10 → 8
// // //     paddingVertical: 5,               // 🔥 REDUCED: 6 → 5
// // //     backgroundColor: '#FAFAFA',
// // //     flexWrap: 'wrap',
// // //   },
// // //   tag: {
// // //     backgroundColor: '#E0E7FF',
// // //     paddingHorizontal: 5,             // 🔥 REDUCED: 6 → 5
// // //     paddingVertical: 2,
// // //     borderRadius: 4,
// // //   },
// // //   tagText: {
// // //     fontSize: 8,                      // 🔥 REDUCED: 9 → 8
// // //     fontWeight: '600',
// // //     color: '#3730A3',
// // //   },
// // //   infoBox: {
// // //     padding: 8,                       // 🔥 REDUCED: 10 → 8
// // //   },
// // //   title: {
// // //     fontSize: 11,                     // 🔥 REDUCED: 12 → 11
// // //     fontWeight: '700',
// // //     marginBottom: 5,                  // 🔥 REDUCED: 6 → 5
// // //     color: '#0F172A',
// // //     lineHeight: 13,
// // //   },
// // //   detailRow: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     gap: 5,
// // //     marginBottom: 3,                  // 🔥 REDUCED: 4 → 3
// // //   },
// // //   detailText: {
// // //     fontSize: 9,                      // 🔥 REDUCED: 10 → 9
// // //     color: '#64748B',
// // //     flex: 1,
// // //   },
// // //   priceText: {
// // //     fontSize: 9,                      // 🔥 REDUCED: 10 → 9
// // //     color: '#10B981',
// // //     fontWeight: '600',
// // //     flex: 1,
// // //   },
// // //   actionsRow: {
// // //     flexDirection: 'row',
// // //     gap: 6,                           // 🔥 REDUCED: 8 → 6
// // //     marginTop: 5,                     // 🔥 REDUCED: 6 → 5
// // //     paddingTop: 5,                    // 🔥 REDUCED: 6 → 5
// // //     borderTopWidth: 1,
// // //     borderTopColor: '#E2E8F0',
// // //   },
// // //   actionButton: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     gap: 3,                           // 🔥 REDUCED: 4 → 3
// // //     backgroundColor: '#F1F5F9',
// // //     paddingHorizontal: 6,             // 🔥 REDUCED: 8 → 6
// // //     paddingVertical: 3,               // 🔥 REDUCED: 4 → 3
// // //     borderRadius: 5,
// // //   },
// // //   actionText: {
// // //     fontSize: 9,                      // 🔥 REDUCED: 10 → 9
// // //     fontWeight: '600',
// // //     color: '#0F70F0',
// // //   },
// // //   bookButton: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //     gap: 5,                           // 🔥 REDUCED: 6 → 5
// // //     backgroundColor: '#0EA5E9',
// // //     paddingVertical: 8,               // 🔥 REDUCED: 10 → 8
// // //   },
// // //   bookText: {
// // //     fontSize: 12,                     // 🔥 REDUCED: 13 → 12
// // //     fontWeight: '600',
// // //     color: '#fff',
// // //   },
// // //   arrowLeft: {
// // //     position: 'absolute',
// // //     left: 4,
// // //     top: '40%',
// // //     zIndex: 10,
// // //     backgroundColor: 'rgba(255,255,255,0.9)',
// // //     borderRadius: 16,
// // //     padding: 4,
// // //     elevation: 3,
// // //   },
// // //   arrowRight: {
// // //     position: 'absolute',
// // //     right: 4,
// // //     top: '40%',
// // //     zIndex: 10,
// // //     backgroundColor: 'rgba(255,255,255,0.9)',
// // //     borderRadius: 16,
// // //     padding: 4,
// // //     elevation: 3,
// // //   },
// // // });

// // // export default TopServiceProviders;


// // // components/LandingPage/TopServiceProviders.js

// // import React, { useRef, useState } from "react";
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   ScrollView,
// //   Image,
// //   useWindowDimensions,
// // } from "react-native";
// // import { Ionicons } from "@expo/vector-icons";
// // import { useNavigation } from "@react-navigation/native";
// // import AuthPromptModal from "./AuthPromptModal";

// // // ⭐ TEMP SERVICE IMAGES (Replace later)
// // const serviceImages = {
// //   1: require("../../assets/pottery_1.jpg"),
// //   2: require("../../assets/pottery_1.jpg"),
// //   3: require("../../assets/pottery_1.jpg"),
// //   4: require("../../assets/pottery_1.jpg"),
// //   5: require("../../assets/pottery_1.jpg"),
// //   6: require("../../assets/pottery_1.jpg"),
// // };

// // // ⭐ SERVICES DATA
// // const services = [
// //   {
// //     id: 1,
// //     title: "Hunza Village Photo Walk + Apricot Drying (Hunza)",
// //     location: "Hunza",
// //     duration: "3 hour(s)",
// //     capacity: "Up to 8",
// //     price: "Rs 0 / person",
// //     category: "Cultural Experience",
// //     tags: ["walk", "Heritage Walk"],
// //   },
// //   {
// //     id: 2,
// //     title: "Hunza Village Home Meal & Stories",
// //     location: "Karimabad, Hunza",
// //     duration: "2 hour(s)",
// //     capacity: "Up to 6",
// //     price: "Rs 16000 / person",
// //     category: "Cultural Experience",
// //     tags: ["home_experience", "Home Meal"],
// //   },
// //   {
// //     id: 3,
// //     title: "Multan Blue-Pottery Glazing Class",
// //     location: "Multan",
// //     duration: "0 hour(s)",
// //     capacity: "Up to 8",
// //     price: "Rs 4200 / person",
// //     category: "Cultural Experience",
// //     tags: ["workshop", "Craft"],
// //   },
// //   {
// //     id: 4,
// //     title: "Rubab & Folk Rhythms: Intro Workshop",
// //     location: "Peshawar",
// //     duration: "1.5 hour(s)",
// //     capacity: "Up to 5",
// //     price: "Rs 0 / person",
// //     category: "Cultural Experience",
// //     tags: ["workshop", "Music & Dance"],
// //   },
// //   {
// //     id: 5,
// //     title: "Islamabad Heritage Corners Walk",
// //     location: "Islamabad",
// //     duration: "2 hour(s)",
// //     capacity: "Up to 15",
// //     price: "Rs 0 / person",
// //     category: "Cultural Experience",
// //     tags: ["walk", "Heritage Walk"],
// //   },
// //   {
// //     id: 6,
// //     title: "Home-Kitchen Biryani Class with Aunty Samina",
// //     location: "Karachi",
// //     duration: "0 hour(s)",
// //     capacity: "Up to 6",
// //     price: "Rs 18000 / person",
// //     category: "Cultural Experience",
// //     tags: ["home_experience", "Cooking"],
// //   },
// // ];

// // const TopServiceProviders = () => {
// //   const scrollRef = useRef();
// //   const { width } = useWindowDimensions();
// //   const navigation = useNavigation();
// //   const isMobile = width < 768;

// //   const [showModal, setShowModal] = useState(false);

// //   const CARD_WIDTH = isMobile ? 220 : 260;
// //   const IMAGE_HEIGHT = 120;

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.heading}>Traveler-Approved Services</Text>

// //       <ScrollView
// //         horizontal
// //         ref={scrollRef}
// //         showsHorizontalScrollIndicator={false}
// //         contentContainerStyle={styles.scrollContent}
// //       >
// //         {services.map((service) => (
// //           <TouchableOpacity
// //             key={service.id}
// //             style={[styles.card, { width: CARD_WIDTH }]}
// //             onPress={() => setShowModal(true)}
// //           >
// //             {/* ⭐ Image Header */}
// //             <View style={styles.imageWrapper}>
// //               <Image
// //                 source={serviceImages[service.id]}
// //                 style={[styles.image, { height: IMAGE_HEIGHT }]}
// //               />

// //               <View style={styles.gradientOverlay} />

// //               {/* Category Badge */}
// //               <View style={styles.categoryBadge}>
// //                 <Text style={styles.categoryBadgeText}>
// //                   {service.category}
// //                 </Text>
// //               </View>
// //             </View>

// //             {/* ⭐ Tags */}
// //             <View style={styles.tagsRow}>
// //               {service.tags.map((tag, idx) => (
// //                 <View key={idx} style={styles.tag}>
// //                   <Text style={styles.tagText}>{tag}</Text>
// //                 </View>
// //               ))}
// //             </View>

// //             {/* ⭐ Info Section */}
// //             <View style={styles.infoBox}>
// //               <Text style={styles.title} numberOfLines={2}>
// //                 {service.title}
// //               </Text>

// //               <View style={styles.row}>
// //                 <Ionicons name="location-outline" size={12} color="#64748B" />
// //                 <Text style={styles.text}>{service.location}</Text>
// //               </View>

// //               <View style={styles.row}>
// //                 <Ionicons name="time-outline" size={12} color="#64748B" />
// //                 <Text style={styles.text}>{service.duration}</Text>
// //               </View>

// //               <View style={styles.row}>
// //                 <Ionicons name="people-outline" size={12} color="#64748B" />
// //                 <Text style={styles.text}>{service.capacity}</Text>
// //               </View>

// //               <View style={styles.row}>
// //                 <Ionicons name="cash-outline" size={12} color="#10B981" />
// //                 <Text style={styles.priceText}>{service.price}</Text>
// //               </View>
// //             </View>

// //             {/* ⭐ Book button */}
// //             <TouchableOpacity style={styles.bookButton}>
// //               <Ionicons name="calendar-outline" size={14} color="#fff" />
// //               <Text style={styles.bookText}>Book</Text>
// //             </TouchableOpacity>
// //           </TouchableOpacity>
// //         ))}
// //       </ScrollView>

// //       {/* Modal */}
// //       <AuthPromptModal
// //         visible={showModal}
// //         onClose={() => setShowModal(false)}
// //         onContinue={() => navigation.navigate("RoleSelection")}
// //       />
// //     </View>
// //   );
// // };

// // /* ⭐ STYLES (Matches Itineraries & Events) */
// // const styles = StyleSheet.create({
// //   container: {
// //     paddingVertical: 20,
// //     backgroundColor: "#fff",
// //     alignItems: "center",
// //   },

// //   heading: {
// //     fontSize: 26,
// //     fontWeight: "bold",
// //     marginBottom: 20,
// //   },

// //   scrollContent: {
// //     paddingHorizontal: 12,
// //   },

// //   card: {
// //     backgroundColor: "#fff",
// //     borderRadius: 16,
// //     overflow: "hidden",
// //     borderWidth: 1,
// //     borderColor: "#E5E7EB",
// //     elevation: 3,
// //     marginHorizontal: 10,
// //   },

// //   imageWrapper: {
// //     position: "relative",
// //   },

// //   image: {
// //     width: "100%",
// //     resizeMode: "cover",
// //   },

// //   gradientOverlay: {
// //     ...StyleSheet.absoluteFillObject,
// //     backgroundColor: "rgba(0,0,0,0.25)",
// //   },

// //   categoryBadge: {
// //     position: "absolute",
// //     top: 8,
// //     left: 8,
// //     paddingHorizontal: 10,
// //     paddingVertical: 4,
// //     borderRadius: 8,
// //     backgroundColor: "#2563EB",
// //   },

// //   categoryBadgeText: {
// //     fontSize: 10,
// //     fontWeight: "700",
// //     color: "#fff",
// //   },

// //   tagsRow: {
// //     flexDirection: "row",
// //     flexWrap: "wrap",
// //     gap: 6,
// //     paddingHorizontal: 10,
// //     paddingVertical: 6,
// //     backgroundColor: "#F8FAFC",
// //   },

// //   tag: {
// //     backgroundColor: "#E0E7FF",
// //     paddingHorizontal: 6,
// //     paddingVertical: 2,
// //     borderRadius: 5,
// //   },

// //   tagText: {
// //     fontSize: 9,
// //     fontWeight: "600",
// //     color: "#3730A3",
// //   },

// //   infoBox: {
// //     padding: 10,
// //   },

// //   title: {
// //     fontSize: 14,
// //     fontWeight: "700",
// //     marginBottom: 6,
// //     color: "#0F172A",
// //   },

// //   row: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     gap: 6,
// //     marginBottom: 4,
// //   },

// //   text: {
// //     fontSize: 11,
// //     color: "#475569",
// //     flexShrink: 1,
// //   },

// //   priceText: {
// //     fontSize: 11,
// //     fontWeight: "700",
// //     color: "#10B981",
// //   },

// //   bookButton: {
// //     backgroundColor: "#0EA5E9",
// //     paddingVertical: 10,
// //     flexDirection: "row",
// //     justifyContent: "center",
// //     gap: 6,
// //   },

// //   bookText: {
// //     fontSize: 12,
// //     fontWeight: "700",
// //     color: "#fff",
// //   },
// // });

// // export default TopServiceProviders;




// // components/LandingPage/TopServiceProviders.js    

// import React, { useRef, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   useWindowDimensions,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";
// import AuthPromptModal from "./AuthPromptModal";

// // TEMP IMAGES
// const serviceImages = {
//   1: require("../../assets/pottery_1.jpg"),
//   2: require("../../assets/pottery_1.jpg"),
//   3: require("../../assets/pottery_1.jpg"),
//   4: require("../../assets/pottery_1.jpg"),
//   5: require("../../assets/pottery_1.jpg"),
//   6: require("../../assets/pottery_1.jpg"),
// };

// const services = [
//   {
//     id: 1,
//     title: "Hunza Village Photo Walk + Apricot Drying",
//     location: "Hunza",
//     price: "Rs 0 / person",
//     category: "Cultural Experience",
//   },
//   {
//     id: 2,
//     title: "Home Meal & Stories – Local Hunza House",
//     location: "Karimabad, Hunza",
//     price: "Rs 16000 / person",
//     category: "Cultural Experience",
//   },
//   {
//     id: 3,
//     title: "Multan Blue-Pottery Glazing Class",
//     location: "Multan",
//     price: "Rs 4200 / person",
//     category: "Cultural Experience",
//   },
//   {
//     id: 4,
//     title: "Rubab & Folk Rhythms – Intro Workshop",
//     location: "Peshawar",
//     price: "Rs 0 / person",
//     category: "Cultural Experience",
//   },
//   {
//     id: 5,
//     title: "Islamabad Heritage Corners Walk",
//     location: "Islamabad",
//     price: "Rs 0 / person",
//     category: "Cultural Experience",
//   },
//   {
//     id: 6,
//     title: "Home-Kitchen Biryani Class (Karachi)",
//     location: "Karachi",
//     price: "Rs 18000 / person",
//     category: "Cultural Experience",
//   },
// ];

// const TopServiceProviders = () => {
//   const navigation = useNavigation();
//   const scrollRef = useRef();
//   const { width } = useWindowDimensions();
//   const isMobile = width < 768;

//   const [showModal, setShowModal] = useState(false);

//   const CARD_WIDTH = isMobile ? 220 : 260;
//   const IMAGE_HEIGHT = 120;

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Traveler-Approved Services</Text>

//       <ScrollView
//         horizontal
//         ref={scrollRef}
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {services.map((service) => (
//           <TouchableOpacity
//             key={service.id}
//             style={[styles.card, { width: CARD_WIDTH }]}
//             onPress={() => setShowModal(true)}
//           >
//             {/* IMAGE */}
//             <View style={styles.imageWrapper}>
//               <Image
//                 source={serviceImages[service.id]}
//                 style={[styles.image, { height: IMAGE_HEIGHT }]}
//               />

//               <View style={styles.overlay} />

//               <View style={styles.categoryBadge}>
//                 <Text style={styles.categoryBadgeText}>{service.category}</Text>
//               </View>
//             </View>

//             {/* INFO */}
//             <View style={styles.infoBox}>
//               <Text style={styles.title} numberOfLines={2}>
//                 {service.title}
//               </Text>

//               <View style={styles.row}>
//                 <Ionicons name="location-outline" size={12} color="#64748B" />
//                 <Text style={styles.text}>{service.location}</Text>
//               </View>

//               <View style={styles.row}>
//                 <Ionicons name="cash-outline" size={12} color="#10B981" />
//                 <Text style={styles.priceText}>{service.price}</Text>
//               </View>

//               {/* Small link instead of button */}
//               <Text style={styles.bookSmall}>Book Now →</Text>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

//       <AuthPromptModal
//         visible={showModal}
//         onClose={() => setShowModal(false)}
//         onContinue={() => navigation.navigate("RoleSelection")}
//       />
//     </View>
//   );
// };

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
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     overflow: "hidden",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     elevation: 3,
//     marginHorizontal: 10,
//   },
//   imageWrapper: {
//     position: "relative",
//   },
//   image: {
//     width: "100%",
//     resizeMode: "cover",
//   },
//   overlay: {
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
//     backgroundColor: "#2563EB",
//   },
//   categoryBadgeText: {
//     fontSize: 10,
//     fontWeight: "700",
//     color: "#fff",
//   },
//   infoBox: {
//     padding: 10,
//   },
//   title: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: "#0F172A",
//     marginBottom: 6,
//   },
//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//     marginBottom: 4,
//   },
//   text: {
//     fontSize: 11,
//     color: "#475569",
//   },
//   priceText: {
//     fontSize: 11,
//     fontWeight: "700",
//     color: "#10B981",
//   },
//   bookSmall: {
//     marginTop: 6,
//     fontSize: 12,
//     fontWeight: "600",
//     color: "#0EA5E9",
//   },
// });

// export default TopServiceProviders;



// components/LandingPage/TopServiceProviders.js    

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AuthPromptModal from "./AuthPromptModal";

// TEMP SERVICE IMAGES
const serviceImages = {
  1: require("../../assets/hunza_food.jpeg"),
  2: require("../../assets/trad_food.jpeg"),
  3: require("../../assets/pottery_1.jpg"),
  4: require("../../assets/rub_ins.jpeg"),
  5: require("../../assets/islb.jpeg"),
  6: require("../../assets/cooking.jpeg"),
};


// SERVICE DATA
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
    title: "Home Meal & Stories – Local Hunza House",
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
    title: "Rubab & Folk Rhythms – Intro Workshop",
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
    title: "Home-Kitchen Biryani Class (Karachi)",
    location: "Karachi",
    price: "Rs 18000 / person",
    category: "Cultural Experience",
  },
];

const TopServiceProviders = () => {
  const navigation = useNavigation();
  const scrollRef = useRef();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const CARD_WIDTH = isMobile ? 220 : 260;
  const IMAGE_HEIGHT = 120;

  // SCROLL STATES
  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const SCROLL_AMOUNT = 340;

  // Update arrows visibility
  const updateArrows = (x) => {
    setScrollX(x);
  };

  const scrollBy = (direction) => {
    const newX = direction === "left" ? scrollX - SCROLL_AMOUNT : scrollX + SCROLL_AMOUNT;
    scrollRef.current?.scrollTo({ x: newX, animated: true });
    updateArrows(newX);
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
          onScroll={(e) => updateArrows(e.nativeEvent.contentOffset.x)}
          contentContainerStyle={styles.scrollContent}
          onContentSizeChange={(w) => setContentWidth(w)}
        >
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[styles.card, { width: CARD_WIDTH }]}
              onPress={() => setShowModal(true)}
            >
              {/* IMAGE WITH OVERLAY */}
              <View style={styles.imageWrapper}>
                <Image
                  source={serviceImages[service.id]}
                  style={[styles.image, { height: IMAGE_HEIGHT }]}
                />
                <View style={styles.overlay} />

                {/* CATEGORY BADGE */}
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

                {/* SMALL BOOK LINK */}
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
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
    marginHorizontal: 10,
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
    fontSize: 11,
    color: "#10B981",
    fontWeight: "700",
  },
  bookSmall: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#0EA5E9",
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

export default TopServiceProviders;
