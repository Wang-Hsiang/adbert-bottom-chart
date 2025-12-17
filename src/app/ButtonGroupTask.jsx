import React, { useState } from "react";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Box from "@mui/material/Box";

const ButtonGroupTask = () => {
  const [count, setCount] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);

  // 1. 處理點擊計數
  const handleCount = () => {
    setCount((prev) => prev + 1);
  };

  // 2. 處理歸零
  const handleClear = () => {
    setCount(0);
  };

  // 3. 處理 Disable/Able 切換
  const handleToggleDisable = () => {
    setIsDisabled((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mt: 4,
      }}
    >
      <h3>程式碼作業題目 1: Button Group</h3>
      {/* 使用 orientation="vertical" 來達成垂直排列 */}
      <ButtonGroup
        orientation="vertical"
        variant="outlined"
        aria-label="vertical outlined button group"
        size="large"
      >
        {/* CLICK 按鈕：根據 isDisabled 狀態決定是否可以點擊 */}
        <Button onClick={handleCount} disabled={isDisabled}>
          CLICK:{count}
        </Button>

        {/* CLEAR 按鈕 */}
        <Button onClick={handleClear}>CLEAR</Button>

        {/* DISABLE/ABLE 按鈕 */}
        <Button onClick={handleToggleDisable}>
          {isDisabled ? "ABLE" : "DISABLE"}
        </Button>
      </ButtonGroup>
    </Box>
  );
};

export default ButtonGroupTask;