import Button from "@/components/Button"
import CircleButton from "@/components/CircleButton"
import EmojiList from "@/components/EmojiList"
import EmojiPickerModal from "@/components/EmojiPicker"
import EmojiSticker from "@/components/EmojiSticker"
import IconButton from "@/components/IconButton"
import ImageViewer from "@/components/ImageViewer"
import { toJpeg } from "dom-to-image"
import { launchImageLibraryAsync } from "expo-image-picker"
import { saveToLibraryAsync, usePermissions } from "expo-media-library"
import { useEffect, useRef, useState } from "react"
import { ImageSourcePropType, Platform, StyleSheet, View } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { captureRef } from "react-native-view-shot"

const placeholderImage = require("@/assets/images/background-image.png")

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = useState<string>()
  const [pickedEmoji, setPickedEmoji] = useState<ImageSourcePropType>()
  const [isShowOptions, setShowOptions] = useState<boolean>(false)
  const [isOpenEmojiPickerModal, setOpenEmojiPickerModal] = useState<boolean>(false)
  const [permissionsResponse, requestPermissions] = usePermissions()
  const imageRef = useRef<View>(null)

  useEffect(() => {
    if (!permissionsResponse?.granted) requestPermissions()
  }, [])

  const handleSelectImage = async () => {
    let res = await launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    })

    if (!res.canceled) {
      setSelectedImage(res.assets[0].uri)
      setShowOptions(true)
    } else alert("You did not select any image.")
  }

  const handleUseThisPhoto = () => {
    setShowOptions(true)
  }

  const handleReset = () => {
    setShowOptions(false)
  }

  const handleSave = async () => {
    if (Platform.OS !== "web") {
      try {
        const localUrl = await captureRef(imageRef, {
          height: 440,
          quality: 1,
        })

        await saveToLibraryAsync(localUrl)

        if (localUrl) alert("Saved!")
      } catch (e) {
        console.error(e)
      }
    } else {
      try {
        const dataUrl = await toJpeg(imageRef.current, {
          quality: 0.95,
          width: 320,
          height: 440,
        })

        let link = document.createElement("a")

        link.download = "expo-tutorial.jpeg"
        link.href = dataUrl
        link.click()
      } catch (e) {
        console.log(e)
      }
    }
  }

  const handleOpenEmojiPickerModal = () => {
    setOpenEmojiPickerModal(true)
  }

  const handleCloseEmojiPickerModal = () => {
    setOpenEmojiPickerModal(false)
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.imageContainer}>
        <View ref={imageRef} collapsable={false}>
          <ImageViewer placeholderImage={placeholderImage} selectedImage={selectedImage} />
          {pickedEmoji && <EmojiSticker imageSize={40} stickerSource={pickedEmoji} />}
        </View>
      </View>
      {isShowOptions ? (
        <View style={styles.optionsContainer}>
          <View style={styles.optionsRow}>
            <IconButton onPress={handleReset} icon="refresh" label="Reset" />
            <CircleButton onPress={handleOpenEmojiPickerModal} />
            <IconButton onPress={handleSave} icon="save-alt" label="Save" />
          </View>
        </View>
      ) : (
        <View style={styles.footerContainer}>
          <Button theme="primary" label="Choose a photo" onPress={handleSelectImage} />
          <Button label="Use this photo" onPress={handleUseThisPhoto} />
        </View>
      )}
      <EmojiPickerModal isOpen={isOpenEmojiPickerModal} onClose={handleCloseEmojiPickerModal}>
        <EmojiList onSelect={setPickedEmoji} onCloseModal={handleCloseEmojiPickerModal} />
      </EmojiPickerModal>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
  optionsContainer: {
    position: "absolute",
    bottom: 80,
  },
  optionsRow: {
    alignItems: "center",
    flexDirection: "row",
  },
})
