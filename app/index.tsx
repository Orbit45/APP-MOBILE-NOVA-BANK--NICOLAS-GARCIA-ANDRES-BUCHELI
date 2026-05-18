import React, { useState } from "react";
 
import HomeScreen from "../src/screens/HomeScreen";
import LoginScreen from "../src/screens/LoginScreen";
import RegisterScreen from "../src/screens/RegisterScreen";
import SplashScreen from "../src/screens/SplashScreen";
 
type Screen = "login" | "register" | "splash" | "home";
 
export default function Index() {
  const [screen, setScreen] = useState<Screen>("login");
 
  if (screen === "home") {
    return <HomeScreen onLogout={() => setScreen("login")} />;
  }
 
  if (screen === "splash") {
    return <SplashScreen onFinish={() => setScreen("home")} />;
  }
 
  if (screen === "register") {
    return (
      <RegisterScreen
        onGoBack={() => setScreen("login")}
      />
    );
  }
 
  return (
    <LoginScreen
      onRegisterPress={() => setScreen("register")}
      onLoginPress={() => setScreen("splash")}
    />
  );
}
 