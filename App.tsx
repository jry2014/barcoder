import { StatusBar } from 'expo-status-bar';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>EAN Barcode Scanner</Text>

      <View style={styles.camera}>
        {!permission?.granted ? (
          <>
            <Text>
              {permission
                ? permission.canAskAgain
                  ? 'Allow camera access to scan barcodes.'
                  : 'Enable camera access in device settings.'
                : 'Checking camera permission…'}
            </Text>
            {permission?.canAskAgain && (
              <Button title="Allow camera access" onPress={requestPermission} />
            )}
          </>
        ) : (
          <CameraView
            style={styles.preview}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['ean8', 'ean13'] }}
            onBarcodeScanned={
              barcode === null ? ({ data }) => setBarcode(data) : undefined
            }
          />
        )}
      </View>

      <Text>Barcode: {barcode ?? 'Not scanned'}</Text>
      {barcode !== null && (
        <Button title="Scan again" onPress={() => setBarcode(null)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  camera: {
    height: 300,
    marginVertical: 20,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  preview: {
    flex: 1,
  },
});
