import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Reusable, memoized card. memo avoids re-rendering rows that didn't change,
// which matters for FlatList performance.
function UserCard({ user }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      <Text style={styles.address}>{user.address}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  email: {
    fontSize: 14,
    color: "#4f46e5",
    marginTop: 2,
  },
  address: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },
});

export default React.memo(UserCard);
