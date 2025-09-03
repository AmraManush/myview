import React, { useState } from "react";
import { StyleSheet, View, ActivityIndicator, StatusBar, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      
      {/* Custom Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>📺 Nostalgia TV</Text>
      </View>

      {/* WebView */}
      <View style={styles.webviewContainer}>
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#ffcc00" />
            <Text style={styles.loadingText}>Loading Channel...</Text>
          </View>
        )}
        <WebView
          source={{ uri: "https://nostalgia-mine-old-tv.vercel.app" }}
          onLoadEnd={() => setLoading(false)}
          javaScriptEnabled
          domStorageEnabled
          style={styles.webview}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    backgroundColor: "#121212",
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  headerText: {
    color: "#ffcc00",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  webviewContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  webview: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  loadingText: {
    color: "#ffcc00",
    marginTop: 10,
    fontSize: 16,
  },
});
