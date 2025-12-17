import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const ChartTask = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 使用 YouBike 2.0 API
        const response = await axios.get(
          "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"
        );

        // API 回傳通常是一個陣列，我們需要處理資料
        // 1. 篩選：為了圖表美觀，這裡只取前 10 筆資料 (或是你可以 filter 特定區域)
        // 2. 格式化：將欄位名稱轉為圖表容易理解的格式
        console.log(response)
        const rawData = response.data;
        const formattedData = rawData.slice(0, 10).map((station) => ({
          // 處理站點名稱：去除 "YouBike2.0_" 前綴，避免 X 軸文字過長
          name: station.sna.replace("YouBike2.0_", ""),
          bike: station.available_rent_bikes, // sbi: 目前車輛數量
          space: station.available_return_bikes, // bemp: 空位數量
        }));

        setData(formattedData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching YouBike data:", err);
        setError("無法載入 YouBike 資料，可能是 CORS 或網路問題");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>載入 YouBike 資料中...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 800, // 稍微加寬以容納站點名稱
        height: 400,
        margin: "0 auto",
        mt: 5,
      }}
    >
      <Typography variant="h6" gutterBottom>
        程式碼作業題目 2: YouBike 2.0 即時資訊
      </Typography>
      
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60, // 底部留白給傾斜的文字
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          
          {/* X 軸：顯示站點名稱，文字傾斜避免重疊 */}
          <XAxis 
            dataKey="name" 
            angle={-45} 
            textAnchor="end" 
            interval={0} 
            height={80} 
            tick={{ fontSize: 12 }}
          />
          
          <YAxis label={{ value: '數量', angle: -90, position: 'insideLeft' }} />
          
          <Tooltip />
          
          {/* 圖例：顯示顏色代表的意義 */}
          <Legend verticalAlign="top" height={50}/>
          
          {/* 堆疊長條圖 (Stacked Bar) */}
          {/* stackId="a" 相同的 Bar 會堆疊在一起 */}
          <Bar dataKey="bike" stackId="a" fill="#1976d2" name="可借車輛 (Bikes)" />
          <Bar dataKey="space" stackId="a" fill="#82ca9d" name="可還空位 (Spaces)" />
        </BarChart>
      </ResponsiveContainer>
      
      <Typography variant="caption" display="block" sx={{ textAlign: "center", mt: 2, color: "#666" }}>
        資料來源: 臺北市 YouBike 2.0 即時資訊 (前 10 站)
      </Typography>
    </Box>
  );
};

export default ChartTask;