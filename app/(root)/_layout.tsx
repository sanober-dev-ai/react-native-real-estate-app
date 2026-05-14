import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

export default function RootLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  // Signed-out users should go through the auth flow
  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  // Signed-in users can access the root tabs/screens
  return <Stack screenOptions={{ headerShown: false }} />;
}
