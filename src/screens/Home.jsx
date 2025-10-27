import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import UserDetails from "../screens/UserDetails";
import routes from "../routes/routes";

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const navigation = useNavigation();
  const [users, setUsers] = useState([]);
  const [searchedUsers, setSearchedUsers] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")

      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    setSearchedUsers(users);
  }, [users]);
  //   useEffect(() => {
  //     console.error(searchInput);
  //   }, [searchInput]);
  function searching(input) {
    setSearchInput(input);
    if (input.trim() === "" || input == null) {
      setSearchedUsers(users);
    } else {
      let searchedData = users.filter((user) =>
        user.name.toLowerCase().includes(input.toLowerCase())
      );
      setSearchedUsers(searchedData);
    }
  }
  return (
    <View>
      <Text>Search</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 12, marginBottom: 30 }}
        placeholder="Search"
        value={searchInput}
        onChangeText={(text) => searching(text)}
      />
      <View>
        <FlatList
          data={searchedUsers}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                flexDirection: "row",
                padding: 15,
                justifyContent: "space-between",
              }}
              onPress={() =>
                navigation.navigate(routes.userDetails, { id: item.id })
              }
            >
              <Text>{item.name}</Text>
              <FontAwesome name="long-arrow-right" size={24} color="black" />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>
    </View>
  );
}
