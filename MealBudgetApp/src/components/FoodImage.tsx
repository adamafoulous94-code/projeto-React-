import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Image, ImageSourcePropType, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../theme';

type Props = {
  source: ImageSourcePropType;
  label: string;
  style: StyleProp<ViewStyle>;
};

export function FoodImage({ source, label, style }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={[styles.frame, style]}>
      {failed ? (
        <Ionicons name="restaurant-outline" size={32} color={colors.brown} />
      ) : (
        <Image
          source={source}
          accessibilityLabel={label}
          resizeMode="cover"
          style={styles.image}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sage,
  },
  image: { width: '100%', height: '100%' },
});
