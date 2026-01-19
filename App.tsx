import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  Platform,
  Animated,
  Modal,
  FlatList,
  PanResponder,
  GestureResponderEvent,
  Image,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";

let AsyncStorage: any;
try {
  AsyncStorage = require("@react-native-async-storage/async-storage").default;
} catch (e) {
  // Fallback if AsyncStorage is not available
  AsyncStorage = {
    getItem: async () => null,
    setItem: async () => {},
    removeItem: async () => {},
  };
}

// Lightweight SVG icon component with fallback to vector icons
let SvgLib: any;
try {
  SvgLib = require("react-native-svg");
} catch (e) {
  SvgLib = null;
}

const SvgIcon = ({ name, size = 24, color = "#000" }: any) => {
  if (SvgLib) {
    const { Svg, Circle, Rect, Path, Line, G, Polyline } = SvgLib;
    switch (name) {
      case "more-vert":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="6" r="2" fill={color} />
            <Circle cx="12" cy="12" r="2" fill={color} />
            <Circle cx="12" cy="18" r="2" fill={color} />
          </Svg>
        );
      case "equal":
      case "done":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="3" y="8" width="18" height="2.5" rx="1.25" fill={color} />
            <Rect
              x="3"
              y="13.5"
              width="18"
              height="2.5"
              rx="1.25"
              fill={color}
            />
          </Svg>
        );
      case "close":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Line
              x1="5"
              y1="5"
              x2="19"
              y2="19"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <Line
              x1="19"
              y1="5"
              x2="5"
              y2="19"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </Svg>
        );
      case "trash-can":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="3" y="3" width="18" height="2" rx="1" fill={color} />
            <Path
              d="M8 5v14c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V5"
              stroke={color}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Line
              x1="10"
              y1="8"
              x2="10"
              y2="16"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <Line
              x1="14"
              y1="8"
              x2="14"
              y2="16"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </Svg>
        );
      case "history":
        return (
          <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <Path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <Polyline points="3 3 3 8 8 8" />
            <Path d="M12 7v5l3 2" />
          </Svg>
        );
      case "backspace":
        return (
          <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <Path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
            <Path d="m18 9-6 6" />
            <Path d="m12 9 6 6" />
          </Svg>
        );
      case "theme-sun":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="4" fill={color} />
            <G stroke={color} strokeWidth="1.5">
              <Line x1="12" y1="1" x2="12" y2="3" />
              <Line x1="12" y1="21" x2="12" y2="23" />
              <Line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <Line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <Line x1="1" y1="12" x2="3" y2="12" />
              <Line x1="21" y1="12" x2="23" y2="12" />
            </G>
          </Svg>
        );
      case "theme-moon":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
              fill={color}
            />
          </Svg>
        );
      case "info":
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle
              cx="12"
              cy="12"
              r="10"
              fill="none"
              stroke={color}
              strokeWidth="2"
            />
            <Circle cx="12" cy="8" r="1" fill={color} />
            <Path d="M11 11h2v5h-2z" fill={color} />
          </Svg>
        );
      default:
        return <Svg width={size} height={size} />;
    }
  }

  // Fallback to vector icons if svg lib isn't installed
  if (name === "trash-can" || name === "backspace") {
    return (
      <MaterialCommunityIcons
        name={name === "trash-can" ? "trash-can" : "backspace"}
        size={size}
        color={color}
      />
    );
  }
  switch (name) {
    case "more-vert":
      return <MaterialIcons name="more-vert" size={size} color={color} />;
    case "done":
    case "equal":
      return <MaterialIcons name="done" size={size} color={color} />;
    case "history":
      return <MaterialIcons name="history" size={size} color={color} />;
    case "close":
      return <MaterialIcons name="close" size={size} color={color} />;
    case "info":
      return <MaterialIcons name="info-outline" size={size} color={color} />;
    case "theme-sun":
      return <MaterialIcons name="light-mode" size={size} color={color} />;
    case "theme-moon":
      return (
        <MaterialIcons name="nightlight-round" size={size} color={color} />
      );
    default:
      return <MaterialIcons name="help-outline" size={size} color={color} />;
  }
};

const { width } = Dimensions.get("window");

export default function App() {
  const [expression, setExpression] = useState("");
  const [preview, setPreview] = useState("");
  const [isDegree, setIsDegree] = useState(true);
  const [isCalculated, setIsCalculated] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [isLightTheme, setIsLightTheme] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const panelAnimation = useRef(new Animated.Value(0)).current;
  const menuOpacity = useRef(new Animated.Value(0)).current;

  const insets = useSafeAreaInsets();

  // Load saved history and theme on app start
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedHistory = await AsyncStorage.getItem("calculatorHistory");
        const savedTheme = await AsyncStorage.getItem("calculatorTheme");

        if (savedHistory) {
          setHistory(JSON.parse(savedHistory));
        }
        if (savedTheme !== null) {
          setIsLightTheme(JSON.parse(savedTheme));
        }
      } catch (error) {
        console.log("Error loading data:", error);
      }
    };
    loadData();
  }, []);

  // Save history whenever it changes
  useEffect(() => {
    const saveHistory = async () => {
      try {
        await AsyncStorage.setItem(
          "calculatorHistory",
          JSON.stringify(history),
        );
      } catch (error) {
        console.log("Error saving history:", error);
      }
    };
    saveHistory();
  }, [history]);

  // Save theme whenever it changes
  useEffect(() => {
    const saveTheme = async () => {
      try {
        await AsyncStorage.setItem(
          "calculatorTheme",
          JSON.stringify(isLightTheme),
        );
      } catch (error) {
        console.log("Error saving theme:", error);
      }
    };
    saveTheme();
  }, [isLightTheme]);

  // Splash Screen Effect
  useEffect(() => {
    // Show splash screen for 2.5 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Auto-calculate preview whenever expression changes
  useEffect(() => {
    if (expression.length > 0) {
      try {
        let res = evaluateExpression(expression);
        if (res !== undefined && !isNaN(res) && isFinite(res)) {
          let niceRes = parseFloat(res.toFixed(8));
          setPreview(niceRes.toString());
        } else {
          setPreview("");
        }
      } catch (e) {
        setPreview("");
      }
    } else {
      setPreview("");
    }
  }, [expression, isDegree]);

  const evaluateExpression = (expr: string) => {
    let evalStr = expr;
    evalStr = evalStr.replace(/×/g, "*");
    evalStr = evalStr.replace(/÷/g, "/");
    evalStr = evalStr.replace(/π/g, "Math.PI");
    evalStr = evalStr.replace(/e/g, "Math.E");
    evalStr = evalStr.replace(/\^/g, "**");
    evalStr = evalStr.replace(/√/g, "Math.sqrt");
    evalStr = evalStr.replace(/%/g, "/100");
    evalStr = evalStr.replace(/ln\(/g, "Math.log(");
    evalStr = evalStr.replace(/log\(/g, "Math.log10(");

    const degToRad = Math.PI / 180;
    const sin = (x: number) =>
      isDegree ? Math.sin(x * degToRad) : Math.sin(x);
    const cos = (x: number) =>
      isDegree ? Math.cos(x * degToRad) : Math.cos(x);
    const tan = (x: number) =>
      isDegree ? Math.tan(x * degToRad) : Math.tan(x);

    // Using Function instead of eval for better safety in JS environments
    return new Function("sin", "cos", "tan", `return ${evalStr}`)(
      sin,
      cos,
      tan,
    );
  };

  const addNum = (num: string) => {
    let currentExpr = isCalculated ? "" : expression;
    if (isCalculated) setIsCalculated(false);

    if (currentExpr.length > 0) {
      const lastChar = currentExpr.slice(-1);
      if ([")", "π", "e"].includes(lastChar)) {
        currentExpr += "×";
      }
    }
    setExpression(currentExpr + num);
  };

  const addOper = (op: string) => {
    setIsCalculated(false);
    if (expression === "" && op !== "-") return;

    let currentExpr = expression;
    const lastChar = currentExpr.slice(-1);
    if (["+", "-", "×", "÷", "^", "%"].includes(lastChar)) {
      currentExpr = currentExpr.slice(0, -1);
    }
    setExpression(currentExpr + op);
  };

  const addToken = (token: string) => {
    let currentExpr = isCalculated ? "" : expression;
    setIsCalculated(false);

    if (currentExpr.length > 0) {
      const lastChar = currentExpr.slice(-1);
      if (/\d/.test(lastChar) || [")", "π", "e"].includes(lastChar)) {
        if (["(", "π", "e", "√"].includes(token)) {
          currentExpr += "×";
        }
      }
    }

    // Auto-add opening bracket for sqrt
    if (token === "√") {
      setExpression(currentExpr + token + "(");
    } else {
      setExpression(currentExpr + token);
    }
  };

  const addFunc = (func: string) => {
    let currentExpr = isCalculated ? "" : expression;
    setIsCalculated(false);

    if (currentExpr.length > 0) {
      const lastChar = currentExpr.slice(-1);
      if (/\d/.test(lastChar) || [")", "π", "e"].includes(lastChar)) {
        currentExpr += "×";
      }
    }
    setExpression(currentExpr + func + "(");
  };

  const calculate = () => {
    if (!expression) return;
    try {
      let result = evaluateExpression(expression);
      if (!isFinite(result) || isNaN(result)) throw new Error();

      const finalRes = parseFloat(result.toFixed(10)).toString();
      setExpression(finalRes);
      addToHistory(finalRes);
      setPreview("");
      setIsCalculated(true);
    } catch (error) {
      setExpression("Error");
      setTimeout(() => setExpression(""), 1500);
    }
  };

  const backspace = () => {
    if (isCalculated) {
      setExpression("");
      setIsCalculated(false);
      return;
    }
    const functions = ["sin(", "cos(", "tan(", "log(", "ln("];
    let newExpr = expression;
    let deleted = false;

    for (let f of functions) {
      if (newExpr.endsWith(f)) {
        newExpr = newExpr.slice(0, -f.length);
        deleted = true;
        break;
      }
    }
    if (!deleted) newExpr = newExpr.slice(0, -1);
    setExpression(newExpr);
  };

  const toggleMenu = () => {
    if (showMenu) {
      Animated.timing(menuOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setShowMenu(false));
    } else {
      setShowMenu(true);
      Animated.timing(menuOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const closeMenuOverlay = () => {
    Animated.timing(menuOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setShowMenu(false));
  };

  const openPanel = (panelType: "history" | "about") => {
    closeMenuOverlay();
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(panelAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
    if (panelType === "history") setShowHistory(true);
    else setShowAbout(true);
  };

  const closePanel = () => {
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.timing(panelAnimation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setShowHistory(false);
      setShowAbout(false);
    });
  };

  const panelPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, gestureState) =>
        Math.abs(gestureState.dy) > 10,
      onPanResponderMove: () => {},
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dy > 50) {
          closePanel();
        }
      },
    }),
  ).current;

  const addToHistory = (result: string) => {
    setHistory([result, ...history]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const selectFromHistory = (item: string) => {
    setExpression(item);
    closePanel();
  };

  const Button = ({
    label,
    onPress,
    style,
    textStyle,
    icon,
    iconSize = 18,
  }: any) => (
    <TouchableOpacity
      style={[
        styles.button,
        !isLightTheme && styles.buttonDark,
        style,
        !isLightTheme && style === styles.btnSci && styles.btnSciDark,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon ? (
        icon
      ) : (
        <Text
          style={[
            styles.btnText,
            !isLightTheme && styles.btnTextDark,
            textStyle,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );

  // Show splash screen if showSplash is still true
  if (showSplash) {
    return (
      <View style={[styles.container, styles.splashContainer]}>
        <View style={styles.splashContent}>
          <Image
            source={require("./assets/icon.png")}
            style={styles.splashIcon}
          />
          <Text style={styles.appName}>DoCalculator</Text>
          <Text style={styles.splashSubtitle}>Scientific Calculator</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { marginBottom: insets.bottom + 18 },
        !isLightTheme && styles.containerDark,
      ]}
    >
      {/* Header Navigation */}
      <View style={[styles.header, !isLightTheme && styles.headerDark]}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity onPress={toggleMenu} style={styles.menuButton}>
          <SvgIcon
            name="more-vert"
            size={24}
            color={isLightTheme ? "#4e54c8" : "#7b85d6"}
          />
        </TouchableOpacity>
      </View>
      {/* Display Area */}
      <View
        style={[styles.displayArea, !isLightTheme && styles.displayAreaDark]}
      >
        <Text
          style={[styles.historyText, !isLightTheme && styles.historyTextDark]}
        >
          {preview}
        </Text>
        <TextInput
          style={[styles.mainInput, !isLightTheme && styles.mainInputDark]}
          value={expression}
          placeholder="0"
          placeholderTextColor={isLightTheme ? "#ddd" : "#555"}
          editable={false}
          showSoftInputOnFocus={false}
        />
      </View>
      {/* Function Bar */}
      <View
        style={[styles.functionBar, !isLightTheme && styles.functionBarDark]}
      >
        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity onPress={() => setIsDegree(true)}>
            <Text
              style={[
                styles.modeBtn,
                isDegree && styles.modeActive,
                !isLightTheme && styles.modeBtnDark,
              ]}
            >
              DEG
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsDegree(false)}>
            <Text
              style={[
                styles.modeBtn,
                !isDegree && styles.modeActive,
                !isLightTheme && styles.modeBtnDark,
              ]}
            >
              RAD
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={backspace}>
          <SvgIcon
            name="backspace"
            size={24}
            color={isLightTheme ? "#4e54c8" : "#7b85d6"}
          />
        </TouchableOpacity>
      </View>
      {/* Keypad */}
      <View style={[styles.keypad, !isLightTheme && styles.keypadDark]}>
        <Button
          label="sin"
          onPress={() => addFunc("sin")}
          style={styles.btnSci}
        />
        <Button
          label="cos"
          onPress={() => addFunc("cos")}
          style={styles.btnSci}
        />
        <Button
          label="tan"
          onPress={() => addFunc("tan")}
          style={styles.btnSci}
        />
        <Button
          label="AC"
          onPress={() => setExpression("")}
          textStyle={{ color: "#ff4757", fontWeight: "700", fontSize: 18 }}
        />
        <Button label="÷" onPress={() => addOper("÷")} />

        <Button
          label="ln"
          onPress={() => addFunc("ln")}
          style={styles.btnSci}
        />
        <Button
          label="log"
          onPress={() => addFunc("log")}
          style={styles.btnSci}
        />
        <Button label="^" onPress={() => addToken("^")} style={styles.btnSci} />
        <Button label="(" onPress={() => addToken("(")} style={styles.btnSci} />
        <Button label=")" onPress={() => addToken(")")} style={styles.btnSci} />

        <Button label="√" onPress={() => addToken("√")} style={styles.btnSci} />
        <Button label="7" onPress={() => addNum("7")} />
        <Button label="8" onPress={() => addNum("8")} />
        <Button label="9" onPress={() => addNum("9")} />
        <Button label="×" onPress={() => addOper("×")} />

        <Button label="π" onPress={() => addToken("π")} style={styles.btnSci} />
        <Button label="4" onPress={() => addNum("4")} />
        <Button label="5" onPress={() => addNum("5")} />
        <Button label="6" onPress={() => addNum("6")} />
        <Button label="−" onPress={() => addOper("-")} />

        <Button label="e" onPress={() => addToken("e")} style={styles.btnSci} />
        <Button label="1" onPress={() => addNum("1")} />
        <Button label="2" onPress={() => addNum("2")} />
        <Button label="3" onPress={() => addNum("3")} />
        <Button label="+" onPress={() => addOper("+")} />

        <Button label="." onPress={() => addToken(".")} />
        <Button label="00" onPress={() => addNum("00")} />
        <Button label="0" onPress={() => addNum("0")} />
        <Button label="%" onPress={() => addOper("%")} />
        <Button
          onPress={calculate}
          style={styles.btnEq}
          icon={<SvgIcon name="done" size={28} color="#fff" />}
        />
      </View>
      {/* Floating Menu */}
      {showMenu && (
        <View>
          <TouchableOpacity
            style={styles.menuBackdrop}
            activeOpacity={1}
            onPress={closeMenuOverlay}
          />
          <Animated.View
            style={[
              styles.floatingMenu,
              !isLightTheme && styles.floatingMenuDark,
              { opacity: menuOpacity },
            ]}
          >
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => openPanel("history")}
            >
              <SvgIcon
                name="history"
                size={22}
                color={isLightTheme ? "#4e54c8" : "#7b85d6"}
              />
              <Text
                style={[
                  styles.menuItemText,
                  !isLightTheme && styles.menuItemTextDark,
                ]}
              >
                History
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setIsLightTheme(!isLightTheme);
                closeMenuOverlay();
              }}
            >
              <SvgIcon
                name={isLightTheme ? "theme-moon" : "theme-sun"}
                size={22}
                color={isLightTheme ? "#4e54c8" : "#7b85d6"}
              />
              <Text
                style={[
                  styles.menuItemText,
                  !isLightTheme && styles.menuItemTextDark,
                ]}
              >
                Theme
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => openPanel("about")}
            >
              <SvgIcon
                name="info"
                size={20}
                color={isLightTheme ? "#4e54c8" : "#7b85d6"}
              />
              <Text
                style={[
                  styles.menuItemText,
                  !isLightTheme && styles.menuItemTextDark,
                ]}
              >
                About
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
      {/* History Modal */}
      <Modal visible={showHistory} transparent animationType="none">
        <Animated.View
          style={[styles.modalOverlay, { opacity: overlayOpacity }]}
        >
          <Animated.View
            style={[
              styles.modalPanel,
              !isLightTheme && styles.modalPanelDark,
              {
                transform: [
                  {
                    translateY: panelAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [400, 0],
                    }),
                  },
                ],
              },
            ]}
            {...panelPanResponder.panHandlers}
          >
            <View
              style={[
                styles.dragHandle,
                !isLightTheme && styles.dragHandleDark,
              ]}
            />
            <View
              style={[
                styles.modalHeader,
                !isLightTheme && styles.modalHeaderDark,
              ]}
            >
              <Text
                style={[
                  styles.modalTitle,
                  !isLightTheme && styles.modalTitleDark,
                ]}
              >
                History
              </Text>
              <TouchableOpacity
                onPress={closePanel}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <SvgIcon
                  name="close"
                  size={24}
                  color={isLightTheme ? "#999" : "#666"}
                />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.historyList}>
              {history.length === 0 ? (
                <Text
                  style={[
                    styles.emptyText,
                    !isLightTheme && styles.emptyTextDark,
                  ]}
                >
                  No history yet
                </Text>
              ) : (
                history.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.historyItem,
                      !isLightTheme && styles.historyItemDark,
                    ]}
                    onPress={() => selectFromHistory(item)}
                  >
                    <Text
                      style={[
                        styles.historyItemText,
                        !isLightTheme && styles.historyItemTextDark,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>

            {history.length > 0 && (
              <TouchableOpacity
                style={[
                  styles.clearButton,
                  !isLightTheme && styles.clearButtonDark,
                ]}
                onPress={clearHistory}
              >
                <SvgIcon name="trash-can" size={20} color="#fff" />
                <Text style={styles.clearButtonText}>Clear History</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </Animated.View>
      </Modal>
      {/* About Modal */}
      <Modal visible={showAbout} transparent animationType="none">
        <Animated.View
          style={[styles.modalOverlay, { opacity: overlayOpacity }]}
        >
          <Animated.View
            style={[
              styles.modalPanel,
              !isLightTheme && styles.modalPanelDark,
              {
                transform: [
                  {
                    translateY: panelAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [400, 0],
                    }),
                  },
                ],
              },
            ]}
            {...panelPanResponder.panHandlers}
          >
            <View
              style={[
                styles.dragHandle,
                !isLightTheme && styles.dragHandleDark,
              ]}
            />
            <View
              style={[
                styles.modalHeader,
                !isLightTheme && styles.modalHeaderDark,
              ]}
            >
              <Text
                style={[
                  styles.modalTitle,
                  !isLightTheme && styles.modalTitleDark,
                ]}
              >
                About
              </Text>
              <TouchableOpacity
                onPress={closePanel}
                hitSlop={{
                  top: insets.top + 10,
                  right: 10,
                  bottom: 10,
                  left: 10,
                }}
              >
                <SvgIcon
                  name="close"
                  size={24}
                  color={isLightTheme ? "#999" : "#666"}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={[
                styles.aboutContent,
                !isLightTheme && styles.aboutContentDark,
              ]}
            >
              <View style={styles.aboutSection}>
                <Text
                  style={[
                    styles.aboutTitle,
                    !isLightTheme && styles.aboutTitleDark,
                  ]}
                >
                  Do Calculator
                </Text>
                <Text
                  style={[
                    styles.aboutVersion,
                    !isLightTheme && styles.aboutVersionDark,
                  ]}
                >
                  Version 3.0.0
                </Text>
              </View>

              <View style={styles.aboutSection}>
                <Text
                  style={[
                    styles.aboutHeading,
                    !isLightTheme && styles.aboutHeadingDark,
                  ]}
                >
                  Features
                </Text>
                <Text
                  style={[
                    styles.aboutText,
                    !isLightTheme && styles.aboutTextDark,
                  ]}
                >
                  ✓ Basic arithmetic operations{"\n"}✓ Trigonometric functions
                  (sin, cos, tan){"\n"}✓ Logarithmic functions (log, ln){"\n"}✓
                  Square root (√){"\n"}✓ Exponents (^){"\n"}✓ Constants (π, e)
                  {"\n"}✓ Degree/Radian toggle{"\n"}✓ Dark/Light theme{"\n"}✓
                  Calculation history
                </Text>
              </View>

              <View style={styles.aboutSection}>
                <Text
                  style={[
                    styles.aboutHeading,
                    !isLightTheme && styles.aboutHeadingDark,
                  ]}
                >
                  About
                </Text>
                <Text
                  style={[
                    styles.aboutText,
                    !isLightTheme && styles.aboutTextDark,
                  ]}
                >
                  A powerful scientific calculator with a beautiful user
                  interface. It supports advanced mathematical operations and
                  provides a seamless user experience.
                </Text>
              </View>

              <View style={styles.aboutSection}>
                <Text
                  style={[
                    styles.aboutHeading,
                    !isLightTheme && styles.aboutHeadingDark,
                  ]}
                >
                  Developer
                </Text>
                <Text
                  style={[
                    styles.aboutText,
                    !isLightTheme && styles.aboutTextDark,
                  ]}
                >
                  Built with React Native
                </Text>
              </View>
            </ScrollView>
          </Animated.View>
        </Animated.View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafbfc",
  },
  containerDark: {
    backgroundColor: "#0d0d0d",
  },
  splashContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  splashContent: {
    alignItems: "center",
  },
  splashIcon: {
    width: 120,
    height: 120,
    borderRadius: 30,
  },
  appName: {
    fontSize: 32,
    fontWeight: "800",
    color: "#4e54c8",
    marginTop: 20,
    letterSpacing: 1,
  },
  splashSubtitle: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
    fontWeight: "500",
  },
  header: {
    paddingTop: 10,
    backgroundColor: "#fff",
    paddingBottom: 12,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    borderBottomWidth: 0,
    borderBottomColor: "transparent",
    elevation: 2,
    ...Platform.select({
      web: { boxShadow: "0 1px 3px rgba(0,0,0,0.08)" },
      default: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
    }),
  },
  headerDark: {
    backgroundColor: "#1a1a1a",
    borderBottomColor: "transparent",
  },
  menuButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "rgba(78, 84, 200, 0.08)",
  },
  menuBackdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 99,
  },
  floatingMenu: {
    position: "absolute",
    top: 60,
    right: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    minWidth: 180,
    elevation: 8,
    ...Platform.select({
      web: { boxShadow: "0 2px 8px rgba(0,0,0,0.12)" },
      default: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
      },
    }),
    zIndex: 100,
    paddingVertical: 8,
  },
  floatingMenuDark: {
    backgroundColor: "#2a2a2a",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 2,
  },
  menuItemText: {
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
    marginLeft: 12,
  },
  menuItemTextDark: {
    color: "#fff",
  },
  displayArea: {
    flex: 1,
    maxHeight: 170,
    backgroundColor: "#fff",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
    paddingTop: 30,
  },
  displayAreaDark: {
    backgroundColor: "#161616",
  },
  historyText: {
    fontSize: 22,
    color: "#999",
    marginBottom: 10,
  },
  historyTextDark: {
    color: "#666",
  },
  mainInput: {
    fontSize: 48,
    color: "#1a1a1a",
    fontWeight: "600",
    textAlign: "right",
    width: "100%",
  },
  mainInputDark: {
    color: "#fff",
  },
  functionBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#f5f7fa",
  },
  functionBarDark: {
    backgroundColor: "#1a1a1a",
  },
  modeBtn: {
    fontSize: 13,
    color: "#4e54c8",
    fontWeight: "600",
    padding: 8,
    borderRadius: 6,
  },
  modeBtnDark: {
    color: "#7b85d6",
  },
  modeActive: {
    backgroundColor: "rgba(78, 84, 200, 0.12)",
    borderRadius: 6,
  },
  keypad: {
    flex: 2,
    flexDirection: "row",
    padding: 10,
    flexWrap: "wrap",
    justifyContent: "space-between",
    backgroundColor: "#f5f7fa",
  },
  keypadDark: {
    backgroundColor: "#1a1a1a",
  },
  button: {
    width: (width - 60) / 5,
    height: (width - 60) / 5,
    backgroundColor: "#f0f3f9",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    ...Platform.select({
      web: { boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: { elevation: 4 },
    }),
  },
  buttonDark: {
    backgroundColor: "#2a2a2a",
    ...Platform.select({
      web: { boxShadow: "0 4px 12px rgba(0,0,0,0.4)" },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
      },
      android: { elevation: 6 },
    }),
  },
  btnSci: {
    backgroundColor: "#f0f3f9",
  },
  btnSciDark: {
    backgroundColor: "#2a2a2a",
  },
  btnText: {
    fontSize: 17,
    color: "#1a1a1a",
    fontWeight: "600",
  },
  btnTextDark: {
    color: "#fff",
  },
  btnOpText: {
    color: "#4e54c8",
    fontWeight: "700",
    fontSize: 20,
  },
  btnEq: {
    backgroundColor: "#4e54c8",
    width: (width - 60) / 5,
    borderRadius: 12,
    ...Platform.select({
      web: { boxShadow: "0 4px 12px rgba(78, 84, 200, 0.3)" },
      ios: {
        shadowColor: "#4e54c8",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
      },
      android: { elevation: 6 },
    }),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalPanel: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: "70%",
    paddingBottom: 20,
    elevation: 20,
    ...Platform.select({
      web: { boxShadow: "0 -5px 10px rgba(0,0,0,0.15)" },
      default: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
      },
    }),
  },
  modalPanelDark: {
    backgroundColor: "#1a1a1a",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  dragHandle: {
    width: 40,
    height: 5,
    backgroundColor: "#ddd",
    borderRadius: 2.5,
    alignSelf: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  dragHandleDark: {
    backgroundColor: "#444",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalHeaderDark: {
    borderBottomColor: "#2a2a2a",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  modalTitleDark: {
    color: "#fff",
  },
  historyList: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  historyItem: {
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginVertical: 6,
    borderLeftWidth: 3,
    borderLeftColor: "#4e54c8",
  },
  historyItemDark: {
    backgroundColor: "#252525",
    borderLeftColor: "#7b85d6",
  },
  historyItemText: {
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },
  historyItemTextDark: {
    color: "#fff",
  },
  emptyText: {
    fontSize: 15,
    color: "#bbb",
    textAlign: "center",
    marginTop: 40,
  },
  emptyTextDark: {
    color: "#666",
  },
  clearButton: {
    backgroundColor: "#ff4757",
    marginHorizontal: 15,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    elevation: 4,
    ...Platform.select({
      web: { boxShadow: "0 2px 4px rgba(255,71,87,0.3)" },
      default: {
        shadowColor: "#ff4757",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
    }),
  },
  clearButtonDark: {
    backgroundColor: "#c92a2a",
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 8,
  },
  aboutContent: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  aboutContentDark: {
    backgroundColor: "#161616",
  },
  aboutSection: {
    marginVertical: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#4e54c8",
    marginBottom: 5,
  },
  aboutTitleDark: {
    color: "#7b85d6",
  },
  aboutVersion: {
    fontSize: 13,
    color: "#bbb",
  },
  aboutVersionDark: {
    color: "#666",
  },
  aboutHeading: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  aboutHeadingDark: {
    color: "#fff",
  },
  aboutText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },
  aboutTextDark: {
    color: "#aaa",
  },
});
