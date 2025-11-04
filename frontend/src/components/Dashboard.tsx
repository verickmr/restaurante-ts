import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../services/api";

const Dashboard = () => {
  const [salesData, setSalesData] = useState<any[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/sales/overview").then(res => setSalesData(res.data));
    api.get("/products/top").then(res => setTopProducts(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Vendas por Loja</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={salesData}>
          <XAxis dataKey="store" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_sales" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>

      <h2>Top 10 Produtos</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={topProducts}>
          <XAxis dataKey="product" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="times_sold" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Dashboard;
