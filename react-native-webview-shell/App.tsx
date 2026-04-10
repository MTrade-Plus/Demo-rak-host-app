import { useCallback, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';
import { getAngularDevUrl } from './devServerUrl';

export default function App() {
  const [showWebView, setShowWebView] = useState(false);
  const url = getAngularDevUrl();

  const handleLoad = useCallback(() => {
    setShowWebView(true);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      {showWebView ? (
        Platform.OS === 'ios' ? (
          <KeyboardAvoidingView style={styles.fill} behavior="padding" enabled>
            <WebView
              style={{ flex: 1 }}
              source={{ uri: url }}
              startInLoadingState
              allowsBackForwardNavigationGestures
              keyboardDisplayRequiresUserAction={false}
              contentInsetAdjustmentBehavior="automatic"
            />
          </KeyboardAvoidingView>
        ) : (
          <WebView
            style={styles.webview}
            source={{ uri: url }}
            startInLoadingState
            allowsBackForwardNavigationGestures
            nestedScrollEnabled
            scrollEnabled
          />
        )
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.title}>WebView shell</Text>
          <Text style={styles.subtitle}>Target: {url}</Text>
          <Text style={styles.note}>
            Run Angular on port 4200 with network access, e.g.{' '}
            <Text style={styles.mono}>ng serve --host 0.0.0.0 --port 4200</Text>. If the WebView shows JSON
            with &quot;runtimeVersion&quot; and &quot;8081&quot;, that is Expo Metro — you opened the wrong
            port; this shell always uses :4200 for the web app.
          </Text>
          <Text style={styles.note}>
            iOS uses <Text style={styles.mono}>KeyboardAvoidingView</Text>; Android uses <Text style={styles.mono}>softwareKeyboardLayoutMode: resize</Text>. Angular{' '}
            <Text style={styles.mono}>ViewportService</Text> scrolls focused inputs into view.
          </Text>
          <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={handleLoad}>
            <Text style={styles.buttonLabel}>Load app in WebView</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  fill: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e7e9ea',
  },
  subtitle: {
    fontSize: 15,
    color: '#8b98a5',
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
  },
  note: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8b98a5',
  },
  mono: {
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
    color: '#e7e9ea',
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: '#1d9bf0',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f1419',
  },
});
