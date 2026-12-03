// Activity 5: Fetching External Data
// Dacutanan, Rhiza Mae - BSIT 3A, Northwest Samar State University
//
// Fetches quotes from the free DummyJSON API and shows them as
// "practice lines" for calligraphy.

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';

const API_URL = 'https://dummyjson.com/quotes?limit=10';

export default function App() {
  // State 1: the data fetched from the API
  const [quotes, setQuotes] = useState([]);
  // State 2: loading indicator
  const [loading, setLoading] = useState(true);
  // Extra state: error message, if the request fails
  const [error, setError] = useState(null);

  // Empty dependency array: runs once, when the component mounts
  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const json = await response.json();
        setQuotes(json.quotes);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Practice Lines</Text>
            <Text style={styles.subtitle}>
              Quotes worth writing out by hand.
            </Text>
          </View>
          <View style={styles.seal}>
            <Text style={styles.sealText}>MB</Text>
          </View>
        </View>

        <View style={styles.headerRule} />

        {/* Loading state */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="small" color={colors.ink} />
            <Text style={styles.statusText}>Loading...</Text>
          </View>
        )}

        {/* Error state */}
        {!loading && error && (
          <View style={styles.center}>
            <Text style={styles.errorTitle}>Could not load quotes</Text>
            <Text style={styles.statusText}>{error}</Text>
            <Text style={styles.statusText}>
              Check your internet connection and reload the app.
            </Text>
          </View>
        )}

        {/* Data */}
        {!loading &&
          !error &&
          quotes.map((item) => (
            <View key={item.id} style={styles.quoteBlock}>
              <View style={styles.stroke} />
              <View style={styles.quoteBody}>
                <Text style={styles.quote}>{item.quote}</Text>
                <Text style={styles.author}>{item.author}</Text>
              </View>
            </View>
          ))}

        {!loading && !error && (
          <Text style={styles.footer}>
            Melben Belano, BSSIT 3A, Northwest Samar State University
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });

const colors = {
  paper: '#EDEFF3',
  ink: '#1B2340',
  softInk: '#4A5578',
  rule: '#C6CCDA',
  seal: '#B23A48',
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.paper,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  content: {
    paddingHorizontal: 26,
    paddingTop: 28,
    paddingBottom: 48,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 40,
    lineHeight: 46,
    color: colors.ink,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontFamily: serif,
    fontSize: 15,
    color: colors.softInk,
    marginTop: 6,
  },
  seal: {
    width: 46,
    height: 46,
    borderRadius: 6,
    backgroundColor: colors.seal,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
  },
  sealText: {
    fontFamily: serif,
    fontWeight: '700',
    fontSize: 17,
    color: colors.paper,
  },
  headerRule: {
    height: 2,
    backgroundColor: colors.ink,
    marginTop: 22,
    marginBottom: 12,
    width: 64,
  },

  quoteBlock: {
    flexDirection: 'row',
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.rule,
  },
  stroke: {
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.ink,
    marginRight: 16,
  },
  quoteBody: {
    flex: 1,
  },
  quote: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 20,
    lineHeight: 30,
    color: colors.ink,
  },
  author: {
    fontFamily: serif,
    fontSize: 14,
    color: colors.seal,
    marginTop: 10,
  },

  center: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  statusText: {
    fontFamily: serif,
    fontSize: 16,
    color: colors.softInk,
    marginTop: 10,
    textAlign: 'center',
  },
  errorTitle: {
    fontFamily: serif,
    fontSize: 20,
    color: colors.seal,
  },
  footer: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 13,
    color: colors.softInk,
    textAlign: 'center',
    marginTop: 32,
  },
});
