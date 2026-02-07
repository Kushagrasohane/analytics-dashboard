import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

function Charts({ data }) {
  return (
    <LineChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="users" />
    </LineChart>
  );
}

export default Charts;