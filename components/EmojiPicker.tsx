import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import { PropsWithChildren } from "react"
import { Modal, Pressable, StyleSheet, Text, View } from "react-native"

type Props = PropsWithChildren<{
  isOpen: boolean
  onClose: () => void
}>

export default function EmojiPickerModal({ isOpen, onClose, children }: Props) {
  return (
    <View>
      <Modal animationType="slide" transparent={true} visible={isOpen}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Choose a sticker</Text>
            <Pressable onPress={onClose}>
              <MaterialIcons name="close" color="#fff" size={12} />
            </Pressable>
          </View>
          {children}
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: "25%",
    width: "100%",
    backgroundColor: "#25292e",
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    position: "absolute",
    bottom: 0,
  },
  header: {
    height: "16%",
    backgroundColor: "#464C55",
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: "#fff",
    fontSize: 16,
  },
})
