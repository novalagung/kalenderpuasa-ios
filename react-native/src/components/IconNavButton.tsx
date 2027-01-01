import React from 'react';
import {Image, Pressable, StyleSheet, type ImageSourcePropType} from 'react-native';

interface IconNavButtonProps {
  normal: ImageSourcePropType;
  active: ImageSourcePropType;
  onPress: () => void;
  disabled?: boolean;
}

const IconNavButton: React.FC<IconNavButtonProps> = ({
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
    opacity: 0.88,
    padding: 4,
  },
  wrapPressed: {
    opacity: 1,
  },
  wrapDisabled: {
    opacity: 0.35,
  },
  img: {
    width: 35,
    height: 35,
  },
});

export default IconNavButton;
