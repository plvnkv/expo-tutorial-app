import { Image } from "expo-image"
import { ImageSourcePropType, StyleSheet } from "react-native"

type Props = {
  placeholderImage: ImageSourcePropType
  selectedImage?: string
}

export default function ImageViewer({ placeholderImage, selectedImage }: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : placeholderImage

  return <Image source={imageSource} style={styles.image} />
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
})
