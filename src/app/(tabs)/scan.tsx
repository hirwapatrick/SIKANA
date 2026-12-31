import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { ScannerActionButton } from '../../../components/scanner/ScannerActionButton';
import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { useAppPreferences } from '../../context/AppPreferences';
import { spacing } from '../../../constants/spacing';
import { isSupportedImageAsset } from '../../utils/image-validation';

type SelectedImage = {
  uri: string;
  source: 'Camera' | 'Photo library';
};

export default function ScanScreen() {
  const { colors } = useAppPreferences();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReady] = useState(false);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(
    null,
  );
  const [busyAction, setBusyAction] = useState<'capture' | 'picker' | null>(
    null,
  );
  const [isRequestingPermission, setIsRequestingPermission] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const requestCameraAccess = async () => {
    setErrorMessage(null);
    setIsRequestingPermission(true);
    try {
      const result = await requestPermission();
      if (!result.granted) {
        setErrorMessage(
          'Camera access was not granted. You can still import an image from your library.',
        );
      }
    } catch {
      setErrorMessage(
        'Could not request camera access. Please check the device permissions.',
      );
    } finally {
      setIsRequestingPermission(false);
    }
  };

  const capturePhoto = async () => {
    const camera = cameraRef.current;
    if (!camera || !cameraReady || busyAction) {
      return;
    }

    setBusyAction('capture');
    setErrorMessage(null);
    try {
      const picture = await camera.takePictureAsync({ quality: 0.9 });
      if (!picture.uri) {
        setErrorMessage('The camera did not return an image. Please try again.');
        return;
      }
      setSelectedImage({ uri: picture.uri, source: 'Camera' });
    } catch {
      setErrorMessage(
        'Could not capture this page. Make sure the camera is clear and try again.',
      );
    } finally {
      setBusyAction(null);
    }
  };

  const importImage = async () => {
    if (busyAction) {
      return;
    }

    setBusyAction('picker');
    setErrorMessage(null);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        allowsMultipleSelection: false,
        quality: 1,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets[0];
      if (!asset || !isSupportedImageAsset(asset)) {
        setErrorMessage(
          'Choose a JPG, PNG, or WebP image. The selected file type could not be verified.',
        );
        return;
      }

      setSelectedImage({ uri: asset.uri, source: 'Photo library' });
    } catch {
      setErrorMessage(
        'Could not open the photo library. Please try again or check the device permissions.',
      );
    } finally {
      setBusyAction(null);
    }
  };

  const clearSelectedImage = () => {
    setSelectedImage(null);
    setCameraReady(false);
    setErrorMessage(null);
  };

  return (
    <AppScreen>
      <View style={styles.heading}>
        <AppText variant="title">Scan documents</AppText>
        <AppText color={colors.textSecondary}>
          Capture a page with your camera or choose an image to preview.
        </AppText>
      </View>

      {selectedImage ? (
        <View style={styles.previewFrame}>
          <Image
            accessibilityLabel={`Document image from ${selectedImage.source}`}
            onError={() =>
              setErrorMessage('This image could not be displayed. Choose another image.')
            }
            resizeMode="contain"
            source={{ uri: selectedImage.uri }}
            style={styles.previewImage}
          />
          <View style={styles.previewBadge}>
            <AppText variant="caption" color={colors.surface}>
              Preview from {selectedImage.source}
            </AppText>
          </View>
        </View>
      ) : permission?.granted ? (
        <View style={styles.cameraFrame}>
          <CameraView
            ref={cameraRef}
            facing="back"
            flash={flashEnabled ? 'on' : 'off'}
            onCameraReady={() => setCameraReady(true)}
            onMountError={() => {
              setCameraReady(false);
              setErrorMessage(
                'The camera could not start. Check camera access and try again.',
              );
            }}
            style={styles.camera}
          />
          <View pointerEvents="none" style={styles.documentGuide}>
            <View style={styles.guideOutline} />
          </View>
          {!cameraReady ? (
            <View style={styles.cameraLoading}>
              <ActivityIndicator color={colors.surface} />
              <AppText variant="caption" color={colors.surface}>
                Starting camera...
              </AppText>
            </View>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ checked: flashEnabled }}
            onPress={() => setFlashEnabled((enabled) => !enabled)}
            style={styles.flashControl}
          >
            <AppText variant="label" color={colors.surface}>
              Flash {flashEnabled ? 'on' : 'off'}
            </AppText>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.permissionPanel, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <View style={[styles.permissionIcon, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="scan" tintColor={colors.primary} size={26} />
          </View>
          {!permission ? <ActivityIndicator color={colors.primary} /> : null}
          <AppText variant="subtitle">
            {permission ? 'Camera access needed' : 'Checking camera access'}
          </AppText>
          <AppText color={colors.textSecondary} style={styles.permissionCopy}>
            {permission?.canAskAgain === false
              ? 'Camera access is blocked. Enable it in your device settings, or import an image below.'
              : 'Allow camera access to capture a document. You can import an image without granting camera access.'}
          </AppText>
          {permission?.canAskAgain === false || !permission ? null : (
            <ScannerActionButton
              icon="scan"
              label="Allow camera"
              loading={isRequestingPermission}
              onPress={requestCameraAccess}
              variant="primary"
            />
          )}
        </View>
      )}

      {errorMessage ? (
        <View style={[styles.errorBox, { borderColor: colors.error, backgroundColor: colors.surface }]} accessibilityRole="alert">
          <AppText variant="caption" color={colors.error}>
            {errorMessage}
          </AppText>
        </View>
      ) : null}

      {selectedImage ? (
        <View style={styles.actions}>
          <ScannerActionButton
            icon="scan"
            label="Take another"
            onPress={clearSelectedImage}
          />
          <ScannerActionButton
            icon="image"
            label="Import another"
            onPress={importImage}
            loading={busyAction === 'picker'}
            variant="primary"
          />
        </View>
      ) : (
        <View style={styles.actions}>
          <ScannerActionButton
            icon="image"
            label="Import image"
            onPress={importImage}
            loading={busyAction === 'picker'}
          />
          <ScannerActionButton
            icon="scan"
            label="Capture page"
            onPress={capturePhoto}
            disabled={!permission?.granted || !cameraReady || busyAction !== null}
            loading={busyAction === 'capture'}
            variant="primary"
          />
        </View>
      )}

      <AppText variant="caption" color={colors.textSecondary}>
        Images remain in this temporary preview. They are not uploaded or
        recognized yet.
      </AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: spacing.sm,
  },
  cameraFrame: {
    height: 390,
    overflow: 'hidden',
    position: 'relative',
    borderRadius: 20,
    backgroundColor: '#111827',
  },
  camera: {
    flex: 1,
  },
  documentGuide: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideOutline: {
    width: '78%',
    height: '76%',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 12,
  },
  cameraLoading: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  flashControl: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
  },
  previewFrame: {
    height: 390,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewBadge: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
  },
  permissionPanel: {
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  permissionIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.iconBackground,
    marginBottom: spacing.sm,
  },
  permissionCopy: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  errorBox: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
  },
});
