import ChartLine from "../../common/charts/LineChart/lineChart";
import BarChart from "../../common/charts/barChart/barChart";
import PieChart from "../../common/charts/pieCharts/pieCharts";
import "./dashboard.css";
const Dashboard = () => {
  return (
    <>
      <div className="pageTitle">
        <h1>Dashboard</h1>
      </div>
      <div className="dashbaordChartWrapper">
        <div className="cardWrapper">
          <div className=""></div>
          <ChartLine></ChartLine>
        </div>
        <div className="cardWrapper">
          <BarChart></BarChart>
        </div>
        <div className="cardWrapper">
          <PieChart></PieChart>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
