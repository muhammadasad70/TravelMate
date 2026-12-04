// screens/Groups/GroupsHomeScreen.js
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  useWindowDimensions,
  Platform,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import api from "../../api";

/* ===== Logging helpers ===== */
const LOG_NS = "GroupsHome";
const devlog = (...args) => {
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[${LOG_NS}]`, ...args);
  }
};
const devwarn = (...args) => {
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.warn(`[${LOG_NS}]`, ...args);
  }
};
const time = () => (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now());

/* ===== Theme ===== */
const COLORS = {
  text: "#0F3A6B",
  textSoft: "#3e5168ff",
  page: "#F7F9FC",
  card: "#FFFFFF",
  sub: "#6B7280",
  border: "#E6EDF7",
  pillBg: "#ECF3FF",
  pillBorder: "#DCE7FF",
  soft: "#F1F5FE",
  accent: "#0c2444ff",
};

const fmtActivity = (s) => s || "No activity yet";
const fmtDate = (iso) => {
  try {
    const d = new Date(iso);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  } catch {
    return iso || "";
  }
};

export default function GroupsHomeScreen() {
  const nav = useNavigation();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Breakpoints -> columns
  const isPhone = width < 480;
  const isTablet = width >= 480 && width < 900;
  const columns = isPhone ? 1 : isTablet ? 2 : 3;

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [groups, setGroups] = useState([]);
  const [invites, setInvites] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("groups"); // "groups" or "invitations"

  const mapGroup = (g, idx) => {
    if (!g || typeof g !== "object") {
      devwarn("mapGroup(): bad item at index", idx, g);
    }
    const mapped = {
      id: Number(g?.id),
      name: g?.name || "Untitled",
      membersCount:
        typeof g?.membersCount === "number"
          ? g.membersCount
          : g?.members_count ?? 0,
      lastActivity: g?.lastActivity || g?.last_activity || null,
    };
    if (!Number.isFinite(mapped.id)) {
      devwarn("mapGroup(): non-finite id, raw=", g);
    }
    return mapped;
  };

  const mapInvite = (i, idx) => {
    if (!i || typeof i !== "object") {
      devwarn("mapInvite(): bad item at index", idx, i);
    }
    const mapped = {
      id: Number(i?.id),
      groupId: Number(i?.group_id ?? i?.groupId ?? 0),
      groupName: i?.group_name ?? i?.groupName ?? null,
      status: i?.status || "pending",
      createdAt: i?.created_at ?? i?.createdAt ?? null,
    };
    if (!Number.isFinite(mapped.id)) {
      devwarn("mapInvite(): non-finite id, raw=", i);
    }
    return mapped;
  };

  const load = useCallback(async () => {
    const t0 = time();
    devlog("load(): fetching /groups/mine and /groups/invites …");
    try {
      setError("");
      setLoading(true);

      const [gResp, iResp] = await Promise.all([
        api.get("/groups/mine").catch((e) => {
          devwarn("GET /groups/mine failed:", e?.response?.status, e?.message);
          return { data: [] };
        }),
        api.get("/groups/invites/mine").catch((e) => {
          devwarn("GET /groups/invites/mine failed:", e?.response?.status, e?.message);
          return { data: [] };
        }),
      ]);

      // groups: prefer { groups: [...] }, fallback to array
      const gData = Array.isArray(gResp.data?.groups)
        ? gResp.data.groups
        : Array.isArray(gResp.data)
        ? gResp.data
        : [];
      devlog("load(): groups raw length =", gData.length);
      const mappedGroups = gData.map(mapGroup);
      devlog("load(): groups mapped length =", mappedGroups.length);
      setGroups(mappedGroups);

      // invites: prefer { invites: [...] }, fallback to array
      const iData = Array.isArray(iResp.data?.invites)
        ? iResp.data.invites
        : Array.isArray(iResp.data)
        ? iResp.data
        : [];
      devlog("load(): invites raw length =", iData.length);
      const mappedInvites = iData.map(mapInvite);
      devlog("load(): invites mapped length =", mappedInvites.length);
      setInvites(mappedInvites);
    } catch (e) {
      devwarn("load(): unexpected error", e);
      setError("Failed to load groups. Check connection.");
    } finally {
      setLoading(false);
      const dt = Math.round(time() - t0);
      devlog(`load(): done in ${dt}ms`);
    }
  }, []);

  useEffect(() => {
    devlog("useEffect[]: initial load()");
    load();
  }, [load]);

  useFocusEffect(
    useCallback(() => {
      devlog("useFocusEffect: screen focused -> reload");
      load();
    }, [load])
  );

  const onRefresh = useCallback(async () => {
    devlog("onRefresh(): start");
    setRefreshing(true);
    await load();
    setRefreshing(false);
    devlog("onRefresh(): end");
  }, [load]);

  const acceptInvite = async (inviteId) => {
    devlog("acceptInvite():", inviteId);
    try {
      await api.post(`/groups/invites/${inviteId}/accept`);
      devlog("acceptInvite(): success -> reload");
      await load();
    } catch (e) {
      devwarn("acceptInvite(): failed", e?.response?.status, e?.message);
      setError("Could not accept invite.");
    }
  };

  const declineInvite = async (inviteId) => {
    devlog("declineInvite():", inviteId);
    try {
      await api.post(`/groups/invites/${inviteId}/decline`);
      devlog("declineInvite(): success -> reload");
      await load();
    } catch (e) {
      devwarn("declineInvite(): failed", e?.response?.status, e?.message);
      setError("Could not decline invite.");
    }
  };

  /* ---------- UI Pieces ---------- */
  const HeaderBar = useMemo(
    () => (
      <View style={styles.appbar}>
        <Pressable
          onPress={() => {
            devlog("nav: goBack()");
            nav.goBack();
          }}
          hitSlop={10}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textSoft} />
        </Pressable>
        <Text style={styles.appbarTitle} numberOfLines={1}>
          Groups
        </Text>
        <View style={{ width: 22 }} />
      </View>
    ),
    [nav]
  );

  const Hero = (
    <View style={styles.hero}>
      <View style={styles.heroIcon}>
        <Ionicons name="people-outline" size={20} color={COLORS.text} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.heroTitle}>Your Groups</Text>
        <Text style={styles.heroSubtitle}>Plan together, vote & chat in real-time.</Text>
      </View>
    </View>
  );

  const QuickActions = (
    <View style={styles.actionsRow}>
      <Pressable
        onPress={() => {
          devlog("nav: CreateGroupModal");
          nav.navigate("CreateGroupModal");
        }}
        android_ripple={{ color: "rgba(255,255,255,0.15)" }}
        style={({ pressed }) => [styles.actionPrimary, pressed && { transform: [{ scale: 0.99 }] }]}
      >
        <Ionicons name="add" size={18} color="#FFF" />
        <Text style={styles.actionPrimaryTxt}>Create Group</Text>
      </Pressable>
    </View>
  );

  const TabSwitcher = (
    <View style={styles.tabWrapper}>
      <Pressable
        onPress={() => setActiveTab("groups")}
        style={({ pressed }) => [
          styles.tabButton,
          activeTab === "groups" && styles.tabButtonActive,
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.tabText, activeTab === "groups" && styles.tabTextActive]}>
          My Groups
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setActiveTab("invitations")}
        style={({ pressed }) => [
          styles.tabButton,
          activeTab === "invitations" && styles.tabButtonActive,
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.tabText, activeTab === "invitations" && styles.tabTextActive]}>
          Invitations {invites.length > 0 && `(${invites.length})`}
        </Text>
      </Pressable>
    </View>
  );

  const SectionLabel = ({ children }) => (
    <View style={styles.sectionPill}>
      <Text style={styles.sectionPillTxt}>{children}</Text>
    </View>
  );

  const renderInvite = ({ item }) => (
    <View key={item.id} style={[styles.cardRow, { marginBottom: 10 }]}>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={styles.bubbleIcon}>
            <Ionicons name="mail-unread-outline" size={16} color={COLORS.text} />
          </View>
          <Text style={styles.cardTitle}>
            {item.groupName || `Group #${item.groupId}`}
          </Text>
        </View>
        <Text style={styles.meta}>
          {item.createdAt ? `Invited: ${fmtDate(item.createdAt)}` : fmtActivity(null)}
        </Text>
        {!!item.status && <Text style={[styles.meta, { marginTop: 2 }]}>Status: {item.status}</Text>}
      </View>
      <View style={styles.rowBtns}>
        <Pressable
          onPress={() => acceptInvite(item.id)}
          style={styles.smallPrimary}
        >
          <Text style={styles.smallPrimaryTxt}>Accept</Text>
        </Pressable>
        <Pressable
          onPress={() => declineInvite(item.id)}
          style={styles.smallGhost}
        >
          <Text style={styles.smallGhostTxt}>Decline</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderGroup = ({ item, index }) => (
    <Pressable
      onPress={() => {
        devlog("nav: GroupDashboard ->", { groupId: item.id, index });
        nav.navigate("GroupDashboard", { groupId: item.id });
      }}
      android_ripple={{ color: "rgba(15,112,240,0.08)" }}
      style={({ pressed }) => [styles.groupCard, pressed && { transform: [{ scale: 0.997 }] }]}
    >
      <View style={styles.groupTop}>
        <View style={styles.bubbleIconLg}>
          <Ionicons name="people-outline" size={18} color={COLORS.text} />
        </View>
        <Ionicons name="chevron-forward" size={18} color={COLORS.sub} />
      </View>
      <Text style={styles.groupName} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.meta}>
        {item.membersCount ?? 0} member{(item.membersCount ?? 0) === 1 ? "" : "s"}
      </Text>
      <Text style={[styles.meta, { marginTop: 2 }]}>{fmtActivity(item.lastActivity)}</Text>
    </Pressable>
  );

  /* ---------- Loading ---------- */
  if (loading) {
    devlog("render: loading UI");
    return (
      <SafeAreaView style={styles.container}>
        {HeaderBar}
        <View style={styles.topPad}>
          {Hero}
          {QuickActions}
          {TabSwitcher}
        </View>
        <View style={styles.center}>
          <ActivityIndicator />
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
        {isPhone && (
          <Pressable
            onPress={() => {
              devlog("nav: FAB CreateGroupModal");
              nav.navigate("CreateGroupModal");
            }}
            style={({ pressed }) => [
              styles.fab,
              { bottom: insets.bottom + 18 },
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <Ionicons name="add" size={22} color="#fff" />
          </Pressable>
        )}
      </SafeAreaView>
    );
  }

  /* ---------- Content ---------- */
  devlog("render: list UI", { groups: groups.length, invites: invites.length, activeTab });
  
  // Render invitations view
  if (activeTab === "invitations") {
    return (
      <SafeAreaView style={styles.container}>
        {HeaderBar}
        <View style={styles.topPad}>
          {Hero}
          {QuickActions}
          {TabSwitcher}
        </View>
        <FlatList
          data={invites}
          keyExtractor={(x) => String(x.id)}
          renderItem={renderInvite}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={{
            paddingBottom: isPhone ? 90 : 40,
            paddingHorizontal: 16,
            maxWidth: 1200,
            alignSelf: "center",
            width: "100%",
          }}
          ListHeaderComponent={
            <>
              {!!error && <Text style={[styles.error, { marginTop: 8 }]}>{error}</Text>}
            </>
          }
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <Ionicons name="mail-outline" size={22} color={COLORS.text} />
              </View>
              <Text style={styles.emptyText}>You don't have any pending invitations.</Text>
            </View>
          }
        />
        {isPhone && (
          <Pressable
            onPress={() => {
              devlog("nav: FAB CreateGroupModal");
              nav.navigate("CreateGroupModal");
            }}
            style={({ pressed }) => [
              styles.fab,
              { bottom: insets.bottom + 18 },
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
          >
            <Ionicons name="add" size={22} color="#fff" />
          </Pressable>
        )}
      </SafeAreaView>
    );
  }

  // Render groups view
  return (
    <SafeAreaView style={styles.container}>
      {HeaderBar}

      <FlatList
        key={columns}
        data={groups}
        keyExtractor={(x) => String(x.id)}
        renderItem={renderGroup}
        numColumns={columns}
        columnWrapperStyle={
          columns > 1
            ? { columnGap: 12, paddingHorizontal: 16, maxWidth: 1200, alignSelf: "center", width: "100%" }
            : null
        }
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{
          paddingBottom: isPhone ? 90 : 40,
          paddingHorizontal: columns === 1 ? 16 : 0,
          maxWidth: 1200,
          alignSelf: "center",
          width: "100%",
        }}
        ListHeaderComponent={
          <View style={styles.topPad}>
            {Hero}
            {QuickActions}
            {TabSwitcher}

            {!!error && <Text style={[styles.error, { paddingHorizontal: 16, marginTop: 8 }]}>{error}</Text>}

            <View
              style={{
                marginTop: 14,
                marginBottom: 12,
                paddingHorizontal: 16,
                maxWidth: 1200,
                alignSelf: "center",
                width: "100%",
              }}
            >
              <SectionLabel>My Groups</SectionLabel>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons name="people-outline" size={22} color={COLORS.text} />
            </View>
            <Text style={styles.emptyText}>You haven't joined any groups yet.</Text>
            <View style={styles.emptyActions}>
              <Pressable
                onPress={() => {
                  devlog("nav: empty-state CreateGroupModal");
                  nav.navigate("CreateGroupModal");
                }}
                style={styles.actionPrimary}
              >
                <Ionicons name="add" size={18} color="#FFF" />
                <Text style={styles.actionPrimaryTxt}>Create Group</Text>
              </Pressable>
            </View>
          </View>
        }
      />

      {isPhone && (
        <Pressable
          onPress={() => {
            devlog("nav: FAB CreateGroupModal");
            nav.navigate("CreateGroupModal");
          }}
          style={({ pressed }) => [
            styles.fab,
            { bottom: insets.bottom + 18 },
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <Ionicons name="add" size={22} color="#fff" />
        </Pressable>
      )}
    </SafeAreaView>
  );
}
/* ===================== FINAL PREMIUM UI STYLES ===================== */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FB" },

  /* ---------- HEADER ---------- */
  appbar: {
    height: 58,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E6EAF0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: "#F2F4F8",
  },
  appbarTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: "#102B52",
    marginRight: 32,
  },

  /* ---------- HERO SECTION (Premium) ---------- */
  topPad: { paddingTop: 10 },

  hero: {
    marginTop: 12,
    marginHorizontal: "auto",
    width: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",

    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { height: 4 } },
      android: { elevation: 4 },
    }),
  },
  heroIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#EDF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F3A6B",
    marginBottom: 4,
  },
  heroSubtitle: {
    color: "#64748B",
    fontSize: 13,
  },

  /* ---------- CREATE GROUP BUTTON ---------- */
  actionsRow: {
    marginTop: 18,
    marginBottom: 8,
    alignSelf: "center",
  },
  actionPrimary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#0C2444",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,

    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { height: 3 } },
      android: { elevation: 3 },
    }),
  },
  actionPrimaryTxt: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },

  /* ---------- TABS (New Premium Pills) ---------- */
  tabWrapper: {
    marginTop: 16,
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    padding: 4,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#E2EAF3",

    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { height: 4 } },
      android: { elevation: 3 },
    }),
  },
  tabButton: {
    paddingHorizontal: 26,
    paddingVertical: 10,
    borderRadius: 40,
  },
  tabButtonActive: {
    backgroundColor: "#0C2444",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  /* ---------- GROUP SECTION LABEL ---------- */
  sectionPill: {
    alignSelf: "flex-start",
    backgroundColor: "#EBF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30,
  },
  sectionPillTxt: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F3A6B",
  },

  /* ---------- GROUP CARDS (Premium Look) ---------- */
  groupCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8EEF5",
    padding: 18,

    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { height: 3 } },
      android: { elevation: 2 },
    }),
  },

  groupTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  bubbleIconLg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  groupName: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "700",
    color: "#0F3A6B",
  },
  meta: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 2,
  },

  /* ---------- EMPTY STATE ---------- */
  emptyCard: {
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 26,
    alignItems: "center",
  },
  emptyIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  emptyText: {
    color: "#6B7280",
    fontSize: 14,
    marginBottom: 14,
  },

  /* ---------- FAB ---------- */
  fab: {
    position: "absolute",
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0C2444",

    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { height: 4 } },
      android: { elevation: 5 },
    }),
  },
});
