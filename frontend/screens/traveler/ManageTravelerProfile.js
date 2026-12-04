
// // screens/Traveler/ManageTravelerProfile.js
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   Platform,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';
// import api from '../../api';

// export default function ManageTravelerProfile({ navigation }) {
//   const insets = useSafeAreaInsets();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [showSuccess, setShowSuccess] = useState(false); // 🔥 NEW: Success banner state

//   const [formData, setFormData] = useState({
//     first_name: '',
//     last_name: '',
//     country_code: '',
//     phone: '',
//     country: '',
//   });

//   const [errors, setErrors] = useState({});

//   // Load current profile data
//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       try {
//         const token = await AsyncStorage.getItem('token');
//         if (!token) throw new Error('Not logged in');

//         const res = await api.get('/user/profile/me', {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (!mounted) return;

//         const user = res?.data || {};
//         setFormData({
//           first_name: user.first_name || '',
//           last_name: user.last_name || '',
//           country_code: user.country_code || '',
//           phone: user.phone || '',
//           country: user.country || '',
//         });
//         setError('');
//       } catch (e) {
//         setError(e?.response?.data?.error || e?.message || 'Failed to load profile');
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     })();
//     return () => {
//       mounted = false;
//     };
//   }, []);

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.first_name.trim()) {
//       newErrors.first_name = 'First name is required';
//     }

//     if (!formData.last_name.trim()) {
//       newErrors.last_name = 'Last name is required';
//     }

//     if (!formData.country.trim()) {
//       newErrors.country = 'Country is required';
//     }

//     if (!formData.country_code.trim()) {
//       newErrors.country_code = 'Country code is required';
//     } else if (!formData.country_code.match(/^\+?\d+$/)) {
//       newErrors.country_code = 'Invalid country code format';
//     }

//     if (!formData.phone.trim()) {
//       newErrors.phone = 'Phone number is required';
//     } else if (!formData.phone.match(/^\d+$/)) {
//       newErrors.phone = 'Phone must contain only numbers';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSave = async () => {
//     if (!validateForm()) {
//       Alert.alert('Validation Error', 'Please fill in all required fields correctly');
//       return;
//     }

//     setSaving(true);
//     setError('');
//     setShowSuccess(false); // Hide any previous success message

//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) throw new Error('Not logged in');

//       // 🔥 Clean country code (ensure it has +)
//       const cleanData = {
//         ...formData,
//         country_code: formData.country_code.startsWith('+') 
//           ? formData.country_code 
//           : `+${formData.country_code}`,
//       };

//       await api.put('/user/profile', cleanData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       // 🔥 Show success banner
//       setShowSuccess(true);

//       // 🔥 Auto-hide success banner after 2 seconds and go back
//       setTimeout(() => {
//         setShowSuccess(false);
//         navigation.goBack();
//       }, 2000);

//     } catch (e) {
//       const errMsg = e?.response?.data?.error || e?.message || 'Failed to update profile';
//       setError(errMsg);
//       Alert.alert('Error', errMsg);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     // Clear error for this field when user starts typing
//     if (errors[field]) {
//       setErrors((prev) => ({ ...prev, [field]: '' }));
//     }
//   };

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.safe}>
//         <View style={styles.center}>
//           <ActivityIndicator size="large" color="#0F70F0" />
//           <Text style={styles.muted}>Loading profile…</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safe}>
//       <ScrollView
//         style={styles.page}
//         contentContainerStyle={{
//           flexGrow: 1,
//           paddingHorizontal: 16,
//           paddingTop: insets.top + 8,
//           paddingBottom: insets.bottom + 24,
//         }}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={[styles.container, styles.maxWidth]}>
//           {/* Header */}
//           <View style={styles.header}>
//             <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
//               <Text style={styles.backText}>‹ Cancel</Text>
//             </TouchableOpacity>
//             <Text style={styles.title}>Edit Profile</Text>
//             <View style={{ width: 60 }} />
//           </View>

//           {/* 🔥 Success Banner */}
//           {showSuccess && (
//             <View style={styles.successBanner}>
//               <Ionicons name="checkmark-circle" size={20} color="#10B981" />
//               <Text style={styles.successText}>Profile updated successfully!</Text>
//             </View>
//           )}

//           {/* Error Banner */}
//           {error && (
//             <View style={styles.errorBanner}>
//               <Ionicons name="alert-circle" size={20} color="#B42318" />
//               <Text style={styles.errorText}>{error}</Text>
//             </View>
//           )}

//           {/* Form */}
//           <View style={styles.form}>
//             {/* First Name */}
//             <View style={styles.fieldGroup}>
//               <Text style={styles.label}>First Name *</Text>
//               <TextInput
//                 style={[styles.input, errors.first_name && styles.inputError]}
//                 value={formData.first_name}
//                 onChangeText={(val) => updateField('first_name', val)}
//                 placeholder="Enter your first name"
//                 placeholderTextColor="#94A3B8"
//                 autoCapitalize="words"
//               />
//               {errors.first_name && (
//                 <Text style={styles.errorHint}>{errors.first_name}</Text>
//               )}
//             </View>

//             {/* Last Name */}
//             <View style={styles.fieldGroup}>
//               <Text style={styles.label}>Last Name *</Text>
//               <TextInput
//                 style={[styles.input, errors.last_name && styles.inputError]}
//                 value={formData.last_name}
//                 onChangeText={(val) => updateField('last_name', val)}
//                 placeholder="Enter your last name"
//                 placeholderTextColor="#94A3B8"
//                 autoCapitalize="words"
//               />
//               {errors.last_name && (
//                 <Text style={styles.errorHint}>{errors.last_name}</Text>
//               )}
//             </View>

//             {/* Country */}
//             <View style={styles.fieldGroup}>
//               <Text style={styles.label}>Country *</Text>
//               <TextInput
//                 style={[styles.input, errors.country && styles.inputError]}
//                 value={formData.country}
//                 onChangeText={(val) => updateField('country', val)}
//                 placeholder="Enter your country"
//                 placeholderTextColor="#94A3B8"
//                 autoCapitalize="words"
//               />
//               {errors.country && (
//                 <Text style={styles.errorHint}>{errors.country}</Text>
//               )}
//             </View>

//             {/* Country Code */}
//             <View style={styles.fieldGroup}>
//               <Text style={styles.label}>Country Code *</Text>
//               <TextInput
//                 style={[styles.input, errors.country_code && styles.inputError]}
//                 value={formData.country_code}
//                 onChangeText={(val) => updateField('country_code', val)}
//                 placeholder="+92"
//                 placeholderTextColor="#94A3B8"
//                 keyboardType="phone-pad"
//               />
//               {errors.country_code && (
//                 <Text style={styles.errorHint}>{errors.country_code}</Text>
//               )}
//             </View>

//             {/* Phone */}
//             <View style={styles.fieldGroup}>
//               <Text style={styles.label}>Phone Number *</Text>
//               <TextInput
//                 style={[styles.input, errors.phone && styles.inputError]}
//                 value={formData.phone}
//                 onChangeText={(val) => updateField('phone', val)}
//                 placeholder="3160077345"
//                 placeholderTextColor="#94A3B8"
//                 keyboardType="phone-pad"
//               />
//               {errors.phone && (
//                 <Text style={styles.errorHint}>{errors.phone}</Text>
//               )}
//             </View>

//             {/* Save Button */}
//             <TouchableOpacity
//               style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
//               onPress={handleSave}
//               disabled={saving}
//             >
//               {saving ? (
//                 <ActivityIndicator size="small" color="#fff" />
//               ) : (
//                 <Text style={styles.saveBtnText}>Save Changes</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// /* ---------- styles ---------- */
// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: '#F6FAFD' },
//   page: { flex: 1 },
//   container: { width: '100%' },
//   maxWidth: { maxWidth: 720, alignSelf: 'center' },

//   center: { 
//     flex: 1, 
//     alignItems: 'center', 
//     justifyContent: 'center',
//     padding: 24,
//   },
//   muted: { marginTop: 12, color: '#64748B', fontSize: 14 },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 24,
//   },
//   backBtn: {
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//   },
//   backText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#0F70F0',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: '800',
//     color: '#0F3A6B',
//   },

//   // 🔥 Success Banner
//   successBanner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     backgroundColor: '#ECFDF5',
//     borderWidth: 1,
//     borderColor: '#A7F3D0',
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 16,
//   },
//   successText: {
//     color: '#059669',
//     fontWeight: '700',
//     fontSize: 14,
//     flex: 1,
//   },

//   errorBanner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     backgroundColor: '#FEF3F2',
//     borderWidth: 1,
//     borderColor: '#FEE4E2',
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 16,
//   },
//   errorText: {
//     color: '#B42318',
//     fontWeight: '600',
//     fontSize: 14,
//     flex: 1,
//   },

//   form: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#EAF0F6',
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.06,
//         shadowRadius: 10,
//         shadowOffset: { width: 0, height: 4 },
//       },
//       android: {
//         elevation: 2,
//       },
//     }),
//   },

//   fieldGroup: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: '#0F3A6B',
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: '#F9FBFE',
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 15,
//     color: '#0F172A',
//   },
//   inputError: {
//     borderColor: '#EF4444',
//     backgroundColor: '#FEF2F2',
//   },
//   errorHint: {
//     fontSize: 12,
//     color: '#EF4444',
//     marginTop: 6,
//     fontWeight: '600',
//   },

//   saveBtn: {
//     backgroundColor: '#0F70F0',
//     borderRadius: 12,
//     paddingVertical: 16,
//     alignItems: 'center',
//     marginTop: 12,
//   },
//   saveBtnDisabled: {
//     opacity: 0.6,
//   },
//   saveBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '800',
//   },
// });


// screens/Traveler/ManageTravelerProfile.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '../../api';

export default function ManageTravelerProfile({ navigation }) {
  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    country_code: '',
    phone: '',
    country: '',
  });

  const [errors, setErrors] = useState({});

  // Load current profile data
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (!token) throw new Error('Not logged in');

        const res = await api.get('/user/profile/me', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!mounted) return;

        const user = res?.data || {};
        setFormData({
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          country_code: user.country_code || '',
          phone: user.phone || '',
          country: user.country || '',
        });
      } catch (e) {
        setError(e?.response?.data?.error || e?.message || 'Failed to load profile');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => (mounted = false);
  }, []);

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
    if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';

    if (!formData.country_code.trim()) {
      newErrors.country_code = 'Country code is required';
    } else if (!formData.country_code.match(/^\+?\d+$/)) {
      newErrors.country_code = 'Invalid country code format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!formData.phone.match(/^\d+$/)) {
      newErrors.phone = 'Phone must contain only numbers';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save handler
  const handleSave = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields correctly');
      return;
    }

    setSaving(true);
    setError('');
    setShowSuccess(false);

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) throw new Error('Not logged in');

      const cleanData = {
        ...formData,
        country_code: formData.country_code.startsWith('+')
          ? formData.country_code
          : `+${formData.country_code}`,
      };

      await api.put('/user/profile', cleanData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        navigation.goBack();
      }, 1200);
    } catch (e) {
      const errMsg = e?.response?.data?.error || e?.message || 'Failed to update profile';
      setError(errMsg);
      Alert.alert('Error', errMsg);
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color="#0F70F0" />
          <Text style={styles.loadingText}>Loading your profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      
      {/* TOP BAR (CLEAN, NO BLUE HEADER) */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={22} color="#0F3A6B" />
        </TouchableOpacity>

        <Text style={styles.topBarTitle}>Edit Profile</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.page}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 40,
          paddingTop: 24,
        }}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.maxWidth}>

          {/* SUCCESS MESSAGE */}
          {showSuccess && (
            <View style={styles.successCard}>
              <Ionicons name="checkmark-circle" size={26} color="#10B981" />
              <Text style={styles.successMsg}>Profile updated successfully</Text>
            </View>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <View style={styles.errorCard}>
              <Ionicons name="alert-circle" size={26} color="#EF4444" />
              <Text style={styles.errorMsg}>{error}</Text>
            </View>
          )}

          {/* AVATAR SECTION */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {formData.first_name?.[0]?.toUpperCase() || ''}
                {formData.last_name?.[0]?.toUpperCase() || ''}
              </Text>
            </View>
            <Text style={styles.avatarName}>
              {formData.first_name} {formData.last_name}
            </Text>
          </View>

          {/* PERSONAL, LOCATION & CONTACT SECTIONS */}
          {renderSection({
            title: "Personal Information",
            icon: "person-outline",
            content: (
              <>
                {renderInput("First Name", "first_name")}
                {renderInput("Last Name", "last_name")}
              </>
            )
          })}

          {renderSection({
            title: "Location",
            icon: "location-outline",
            content: renderInput("Country", "country")
          })}

          {renderSection({
            title: "Contact Information",
            icon: "call-outline",
            content: (
              <View style={styles.row}>
                {renderInput("Code", "country_code", "phone-pad", "0.35")}
                {renderInput("Phone Number", "phone", "phone-pad", "0.65")}
              </View>
            )
          })}

          {/* SAVE BUTTON */}
          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.6 }]}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                <Text style={styles.saveText}>Save Changes</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // Reusable input renderer
  function renderInput(label, field, keyboardType = "default", flex = "1") {
    return (
      <View style={[styles.fieldGroup, { flex: Number(flex) }]}>
        <Text style={styles.label}>{label}</Text>

        <View style={[
          styles.inputContainer,
          focusedField === field && styles.inputFocused,
          errors[field] && styles.inputError
        ]}>
          <TextInput
            style={styles.input}
            value={formData[field]}
            onChangeText={(val) => updateField(field, val)}
            onFocus={() => setFocusedField(field)}
            onBlur={() => setFocusedField('')}
            placeholder={`Enter ${label}`}
            placeholderTextColor="#94A3B8"
            keyboardType={keyboardType}
          />
        </View>

        {errors[field] && (
          <Text style={styles.inputErrorText}>{errors[field]}</Text>
        )}
      </View>
    );
  }

  // Reusable section card
  function renderSection({ title, icon, content }) {
    return (
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name={icon} size={20} color="#132740ff" />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        {content}
      </View>
    );
  }
}

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  page: { flex: 1 },

  maxWidth: {
    maxWidth: 700,
    alignSelf: "center",
    width: "100%",
  },

  // Topbar
  topBar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    backgroundColor: "#FFF",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: "#0F3A6B",
  },

  // Loading
  loaderWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    color: "#64748B",
  },

  // Avatar
  avatarSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#17283eff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#FFF",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { height: 3 } },
      android: { elevation: 6 },
    }),
  },
  avatarText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFF",
  },
  avatarName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F3A6B",
    marginTop: 10,
  },

  // Success / Error Cards
  successCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    padding: 14,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: "#10B981",
    marginBottom: 16,
  },
  successMsg: {
    marginLeft: 10,
    color: "#059669",
    fontWeight: "700",
  },

  errorCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    padding: 14,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: "#EF4444",
    marginBottom: 16,
  },
  errorMsg: {
    marginLeft: 10,
    color: "#B91C1C",
    fontWeight: "700",
  },

  // Section Cards
  sectionCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 12, shadowOffset: { height: 2 } },
      android: { elevation: 3 },
    }),
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  sectionTitle: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "800",
    color: "#0F3A6B",
  },

  // Fields
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 6,
  },
  inputContainer: {
    backgroundColor: "#F1F5F9",
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  input: {
    paddingVertical: 12,
    fontSize: 15,
    color: "#0F172A",
    fontWeight: "500",
  },
  inputFocused: {
    backgroundColor: "#FFF",
    borderColor: "#132740ff",
  },
  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#FEE2E2",
  },
  inputErrorText: {
    marginTop: 4,
    fontSize: 12,
    color: "#EF4444",
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  // Save Button
  saveBtn: {
    marginTop: 10,
    backgroundColor: "#132740ff",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  saveText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
