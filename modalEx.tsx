import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Button,
  StyleSheet,
  Pressable,
} from "react-native";

export default function ModalExample() {
  const [visible, setVisible] = useState(false);
  const [secondModal, setSecondModal] = useState(false); 

  return (
    <View style={styles.container}>
      
      <Button title="Open Modal" onPress={() => setVisible(true)} />

      <Modal visible={visible} transparent animationType="slide"
      supportedOrientations={["landscape","portrait"]}
      >
        <View style={styles.overlay}>
          
          <View style={styles.modalBox}>
            <Text style={styles.title}>Modal 1</Text>

            <Pressable
              style={styles.closeBtn}
              onPress={() => setVisible(false)}
            >
              <Text style={{ color: "white" }}>Close</Text>
            </Pressable>

            <Pressable
              style={styles.closeBtn}
              onPress={() => setSecondModal(true)}
            >
              <Text style={{ color: "white" }}>Open Modal 2</Text>
            </Pressable>
          </View>

          <Modal visible={secondModal} transparent animationType="fade"
          supportedOrientations={["landscape","portrait"]}>
            <View style={styles.overlay}>
              <View style={styles.modalBox}>
                <Text style={styles.title}>Modal 2</Text>

                <Pressable
                  style={styles.closeBtn}
                  onPress={() => setSecondModal(false)}
                >
                  <Text style={{ color: "white" }}>Close Modal 2</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: 300,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  closeBtn: {
    marginTop: 15,
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 8,
  },
});