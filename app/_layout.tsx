import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                gestureEnabled: true,
                animation: "slide_from_right",
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                }}
            />
            <Stack.Screen
                name="(tabs)"
                options={{
                    title: "Movies",
                    headerShown: false,
                }}
            />
        </Stack>
    );
}
