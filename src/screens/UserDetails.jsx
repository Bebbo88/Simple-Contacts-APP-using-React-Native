import { View, Text, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";
import axios from "axios";

export default function UserDetails() {
  const { params } = useRoute();
  const [user, setUser] = useState({});
  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${params.id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, [params]);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={{ borderWidth: 1, borderRadius: 5, alignItems: "center" }}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1760032921488-8e264cec65f9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
            width: 330,
            height: 300,
          }}
        />
        <View style={{ marginTop: 10 }}>
          <Text style={{ padding: 7 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>Name:</Text>{" "}
            {user.name}
          </Text>
          <Text style={{ padding: 7 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>Email:</Text>{" "}
            {user.email}
          </Text>
          <Text style={{ padding: 7 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>
              Phone Number:
            </Text>{" "}
            {user.phone}
          </Text>
        </View>
      </View>
    </View>
  );
}
