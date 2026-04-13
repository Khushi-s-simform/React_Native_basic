import React, { useState } from "react";
import { View } from "react-native";
import CustomButton from "./CustomButton";

export default function Button() {
  const [loading, setLoading] = useState(false);

  return (
    <View style={{ padding: 20 }}>
      
      <CustomButton
        title="Login"
        loading={loading}
        onPress={() => {
          setLoading(true);

          setTimeout(() => {
            setLoading(false);
            console.log("Logged in");
          }, 2000);
        }}
      />

    </View>
  );
}