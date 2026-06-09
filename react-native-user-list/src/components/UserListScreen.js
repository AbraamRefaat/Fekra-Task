import React, { useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchUsers,
  setSearch,
  loadMore,
  selectVisibleUsers,
  selectHasMore,
} from "../redux/usersSlice";
import UserCard from "./UserCard";
import SearchBar from "./SearchBar";

export default function UserListScreen() {
  const dispatch = useDispatch();
  const users = useSelector(selectVisibleUsers);
  const hasMore = useSelector(selectHasMore);
  const search = useSelector((s) => s.users.search);
  const status = useSelector((s) => s.users.status);
  const error = useSelector((s) => s.users.error);
  const fromCache = useSelector((s) => s.users.fromCache);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Stable callbacks help FlatList avoid unnecessary work.
  const renderItem = useCallback(({ item }) => <UserCard user={item} />, []);
  const keyExtractor = useCallback((item) => String(item.id), []);

  const ListFooter = () => {
    if (!hasMore) return null;
    return (
      <TouchableOpacity
        style={styles.loadMoreBtn}
        onPress={() => dispatch(loadMore())}
      >
        <Text style={styles.loadMoreText}>Load More</Text>
      </TouchableOpacity>
    );
  };

  if (status === "loading" && users.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  if (status === "failed") {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.loadMoreBtn}
          onPress={() => dispatch(fetchUsers())}
        >
          <Text style={styles.loadMoreText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Users</Text>
      {fromCache && (
        <Text style={styles.cacheNote}>Showing cached data (offline)</Text>
      )}
      <SearchBar
        value={search}
        onChangeText={(text) => dispatch(setSearch(text))}
      />
      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListFooterComponent={ListFooter}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users found.</Text>
        }
        contentContainerStyle={styles.listContent}
        // Performance tuning props:
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={11}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#4f46e5",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  cacheNote: {
    fontSize: 12,
    color: "#b45309",
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  listContent: {
    paddingVertical: 8,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadMoreBtn: {
    backgroundColor: "#4f46e5",
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  loadMoreText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 15,
    marginBottom: 12,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#9ca3af",
    marginTop: 32,
  },
});
