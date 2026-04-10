import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

/** Angular `ng serve` port — not Expo Metro (8081). */
const ANGULAR_DEV_PORT = 4200;

/**
 * Optional override when Expo cannot infer your machine (e.g. custom networking).
 * Example: `"192.168.1.2"`
 */
const PHYSICAL_DEVICE_HOST: string | null = null;

function parseHost(debuggerOrHostUri: string | undefined): string | null {
  if (!debuggerOrHostUri) return null;
  const host = debuggerOrHostUri.split(':')[0]?.trim();
  return host && host.length > 0 ? host : null;
}

/**
 * Expo Go talks to Metro at `host:8081`. The Angular app on the same Mac should be `host:4200`.
 */
function hostFromExpo(): string | null {
  const fromGo = parseHost(Constants.expoGoConfig?.debuggerHost);
  if (fromGo) return fromGo;

  const fromConfig = parseHost(Constants.expoConfig?.hostUri);
  if (fromConfig) return fromConfig;

  const legacy = (Constants as { manifest?: { debuggerHost?: string } }).manifest?.debuggerHost;
  return parseHost(legacy);
}

export function getAngularDevUrl(): string {
  if (PHYSICAL_DEVICE_HOST) {
    return `http://${PHYSICAL_DEVICE_HOST}:${ANGULAR_DEV_PORT}`;
  }

  if (Platform.OS === 'android') {
    if (!Device.isDevice) {
      return `http://10.0.2.2:${ANGULAR_DEV_PORT}`;
    }
    const lan = hostFromExpo();
    if (lan) return `http://${lan}:${ANGULAR_DEV_PORT}`;
    return `http://10.0.2.2:${ANGULAR_DEV_PORT}`;
  }

  if (Platform.OS === 'ios') {
    if (!Device.isDevice) {
      return `http://127.0.0.1:${ANGULAR_DEV_PORT}`;
    }
    const lan = hostFromExpo();
    if (lan) return `http://${lan}:${ANGULAR_DEV_PORT}`;
    return `http://127.0.0.1:${ANGULAR_DEV_PORT}`;
  }

  const lan = hostFromExpo();
  if (lan) return `http://${lan}:${ANGULAR_DEV_PORT}`;
  return `http://127.0.0.1:${ANGULAR_DEV_PORT}`;
}
