import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React from "react";
import Colors from "../../Shared/Colors";

const Header = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      <Image source={require("../../../assets/logo.png")} style={styles.logo} />
      <View>
        <TextInput placeholder="Search" style={styles.searchBar} />
      </View>
      <Image
        source={require("../../../assets/placeholder.jpg")}
        style={styles.userImage}
      />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  logo: {
    width: 40,
    height: 40,
  },
  searchBar: {
    // height: Dimensions.get("screen").width * 0.11,
    width: Dimensions.get("screen").width * 0.6,
    height: 40,
    borderColor: Colors.gray,
    paddingHorizontal: Dimensions.get("screen").width * 0.05,
    borderWidth: 1,
    borderRadius: 5,
  },
  userImage: {
    height: 40,
    width: 40,
    borderRadius: 50,
  },
});
