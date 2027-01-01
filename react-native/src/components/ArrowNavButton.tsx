import React from 'react';
import {Image, Pressable, StyleSheet, type ImageSourcePropType} from 'react-native';

interface ArrowNavButtonProps {
  normal: ImageSourcePropType;
  active: ImageSourcePropType;
  onPress: () => void;
  disabled?: boolean;
}

const ArrowNavButton: React.FC<ArrowNavButtonProps> = ({
  normal,
  active,
  onPress,
  disabled,
}) => {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.wrap,
        disabled && styles.wrapDisabled,
        !disabled && pressed && styles.wrapPressed,
      ]}>
      {({pressed}) => (
        <Image
          source={pressed && !disabled ? active : normal}
          style={styles.img}
          resizeMode="contain"
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: {
    opacity: 0.8,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  wrapPressed: {
    opacity: 1,
  },
  wrapDisabled: {
    opacity: 0.28,
  },
  img: {
    width: 25,
    height: 40,
  },
});

export default ArrowNavButton;
