import React, { memo, useCallback, useState } from "react";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { ColorButton } from "@/components/ColorButton";
import { getBookmarks } from "@/utils/bookmarks";

// golden amber, like the ⭐ it opens; the same full-colour button as the subjects above it
const GOLD = ["#FFB300", "#FF6F00"];

/** Class screen button: opens ⭐ My Important (the student's starred questions), with how many are saved */
export const ImportantButton = memo(function ImportantButton({ className }: { className: string }) {
  const navigation = useNavigation<any>();
  const [count, setCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getBookmarks(className).then((b) => alive && setCount(b.length));
      return () => {
        alive = false;
      };
    }, [className]),
  );

  return (
    <ColorButton
      testID="button-important"
      title={count > 0 ? `My Imp. Questions · ${count}` : "My Imp. Questions"}
      icon="⭐"
      colors={GOLD}
      onPress={() => navigation.navigate("Bookmarks", { className })}
    />
  );
});
