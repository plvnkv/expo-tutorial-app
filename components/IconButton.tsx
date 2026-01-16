import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import { Pressable, StyleSheet, Text } from "react-native"

type Props = {
  label: string
  icon: keyof typeof MaterialIcons.glyphMap
  onPress: () => void
}

export default function IconButton({ label, icon, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <MaterialIcons name={icon} size={24} color="#fff" />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    color: "#fff",
    marginTop: 12,
  },
})
