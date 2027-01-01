import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Share,
  Platform,
  Image,
  Pressable,
} from 'react-native';
import {CURRENT_YEAR} from '../constants';
import {Colors, Fonts, textStyles} from '../theme';
import {Images} from '../assets/images';

interface InfoModalProps {
  visible: boolean;
  onClose: () => void;
}

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.novalagung.kalenderpuasa';
const APP_STORE_URL = 'https://itunes.apple.com/app/id796222919';

const InfoModal: React.FC<InfoModalProps> = ({visible, onClose}) => {
  const handleShare = async () => {
    const storeUrl = Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
    try {
      await Share.share({
        message: `Aplikasi Kalender Puasa\n${storeUrl}`,
      });
    } catch (_) {}
  };

  const handleFeedback = () => {
    Linking.openURL(
      'mailto:hello@novalagung.com?subject=Feedback Kalender Puasa',
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.card}>
          <Image
            source={Images.logo}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={[styles.appName, {fontFamily: Fonts.lobster}]} allowFontScaling={false}>
            Kalender Puasa
          </Text>
          <Text style={[textStyles.legendBody, styles.version]} allowFontScaling={false}>
            {CURRENT_YEAR}
          </Text>

          <View style={styles.authorSection}>
            <Text style={[textStyles.legendBody, styles.authorLabel]}>Pengembang</Text>
            <Text style={[textStyles.legendTitle, styles.authorName]}>
              Noval Agung Prayogo
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.btnShare]}
            onPress={handleShare}
            activeOpacity={0.85}>
            <Text style={[textStyles.legendTitle, styles.buttonText]}>Bagikan Aplikasi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.btnFeedback]}
            onPress={handleFeedback}
            activeOpacity={0.85}>
            <Text style={[textStyles.legendTitle, styles.buttonText]}>Kirim Feedback</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.btnClose]}
            onPress={onClose}
            activeOpacity={0.85}>
            <Text style={[textStyles.legendTitle, styles.buttonTextDark]}>Tutup</Text>
          </TouchableOpacity>

          <View style={styles.copyrightBar}>
            <Text style={[textStyles.legendBody, styles.copyrightText]}>
              © {CURRENT_YEAR} - Kalender Puasa
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
  },
  card: {
    backgroundColor: Colors.infoCard,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    width: '88%',
    maxWidth: 300,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  logo: {
    width: 200,
    height: 72,
    marginBottom: 8,
  },
  appName: {
    fontSize: 26,
    color: Colors.white,
    marginBottom: 2,
  },
  version: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 14,
  },
  authorSection: {
    marginBottom: 16,
    alignItems: 'center',
  },
  authorLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  authorName: {
    fontSize: 15,
    color: Colors.white,
    marginTop: 4,
  },
  button: {
    width: '100%',
    paddingVertical: 11,
    borderRadius: 4,
    alignItems: 'center',
    marginBottom: 8,
  },
  btnShare: {
    backgroundColor: '#1aa8e0',
  },
  btnFeedback: {
    backgroundColor: '#95c73f',
  },
  btnClose: {
    backgroundColor: '#e4e4e4',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 13,
  },
  buttonTextDark: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  copyrightBar: {
    backgroundColor: '#303030',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 6,
    width: '100%',
  },
  copyrightText: {
    color: Colors.white,
    fontSize: 11,
    textAlign: 'center',
  },
});

export default InfoModal;
