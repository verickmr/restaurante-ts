import db from "../db";

export const getSalesByStore = async () => {
  const result = await db.query(`
    SELECT st.name as store, SUM(s.total_amount) as total_sales
    FROM sales s
    JOIN stores st ON st.id = s.store_id
    WHERE s.sale_status_desc = 'COMPLETED'
    GROUP BY st.name
    ORDER BY total_sales DESC
  `);
  return result.rows;
};

export const getTopProducts = async () => {
  const result = await db.query(`
    SELECT p.name as product, COUNT(*) as times_sold
    FROM product_sales ps
    JOIN products p ON p.id = ps.product_id
    JOIN sales s ON s.id = ps.sale_id
    WHERE s.sale_status_desc = 'COMPLETED'
    GROUP BY p.name
    ORDER BY times_sold DESC
    LIMIT 10
  `);
  return result.rows;
};
