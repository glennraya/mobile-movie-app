import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const index = () => {
    return (
        <View className="flex-1 items-center justify-center ">
            <Text className="text-2xl font-bold">React Native Movies App</Text>
            <Link
                href="/(tabs)"
                className="mt-4 rounded-full bg-black px-4 py-3 text-white"
            >
                Go to Movies
            </Link>
        </View>
    );
};

export default index;
