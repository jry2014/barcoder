import { StatusBar } from 'expo-status-bar';
import {
  CameraView,
  type BarcodeScanningResult,
  useCameraPermissions,
} from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  function handleBarcodeScanned(result: BarcodeScanningResult) {
    if (/^(?:\d{8}|\d{13})$/.test(result.data)) {
      setBarcode((currentBarcode) => currentBarcode ?? result.data);
    }
  }

  function scanAgain() {
    setBarcode(null);
    setCameraError(null);
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>EAN Barcode Scanner</Text>
      <Text style={styles.description}>
        Point the camera at an EAN-8 or EAN-13 barcode.
      </Text>

      <View style={styles.camera}>
        {permission === null ? (
          <Text style={styles.message}>Checking camera permission…</Text>
        ) : !permission.granted ? (
          <View style={styles.permissionMessage}>
            <Text style={styles.message}>
              {permission.canAskAgain
                ? 'Allow camera access to scan barcodes.'
                : 'Enable camera access in your device settings to scan barcodes.'}
            </Text>
            {permission.canAskAgain && (
              <Button title="Allow camera access" onPress={requestPermission} />
            )}
          </View>
        ) : (
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['ean8', 'ean13'] }}
            onBarcodeScanned={barcode === null ? handleBarcodeScanned : undefined}
            onMountError={({ message }) => setCameraError(message)}
          />
        )}
      </View>

      {cameraError !== null && (
        <Text style={styles.error}>Camera error: {cameraError}</Text>
      )}
      <Text style={styles.resultLabel}>Barcode</Text>
      <Text
        accessibilityLiveRegion="polite"
        selectable={barcode !== null}
        style={styles.result}
      >
        {barcode ?? 'No barcode scanned'}
      </Text>
      {barcode !== null && (
        <Button title="Scan again" onPress={scanAgain} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 48,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  description: {
    color: '#555',
    fontSize: 16,
    marginTop: 8,
  },
  camera: {
    flex: 1,
    minHeight: 240,
    marginVertical: 24,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  permissionMessage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    color: '#333',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  error: {
    color: '#b00020',
    marginBottom: 12,
  },
  resultLabel: {
    color: '#555',
    fontSize: 14,
    fontWeight: '600',
  },
  result: {
    fontSize: 22,
    marginTop: 6,
    marginBottom: 16,
    fontVariant: ['tabular-nums'],
  },
});
