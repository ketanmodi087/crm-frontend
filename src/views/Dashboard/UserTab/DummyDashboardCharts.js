import React from "react";
import PropTypes from "prop-types";
import { Card, Grid, Typography } from "@material-ui/core";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const buildOptions = (base, compact) => ({
  ...base,
  chart: { ...base.chart, height: compact ? 220 : 280 },
});

const pipelineOptions = (compact) =>
  buildOptions(
    {
      chart: { type: "column" },
      title: { text: null },
      xAxis: {
        categories: ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"],
        crosshair: true,
        labels: { style: { fontSize: compact ? "10px" : "11px" } },
      },
      yAxis: { min: 0, title: { text: null }, gridLineColor: "#f0f0f0" },
      tooltip: { shared: true, useHTML: true },
      legend: { enabled: false },
      plotOptions: { column: { pointPadding: 0.12, borderWidth: 0 } },
      series: [{ name: "Pipeline Value", color: "#1976d2", data: [42, 68, 55, 38, 72] }],
      credits: { enabled: false },
    },
    compact
  );

const activityOptions = (compact) =>
  buildOptions(
    {
      chart: { type: "areaspline" },
      title: { text: null },
      xAxis: { categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
      yAxis: { title: { text: null }, min: 0, gridLineColor: "#f0f0f0" },
      legend: { enabled: true, itemStyle: { fontSize: "11px" } },
      plotOptions: { areaspline: { fillOpacity: 0.15 } },
      series: [
        { name: "Calls", color: "#43a047", data: [12, 18, 14, 22, 19, 8, 5] },
        { name: "Emails", color: "#fb8c00", data: [24, 28, 32, 26, 30, 12, 8] },
      ],
      credits: { enabled: false },
    },
    compact
  );

const conversionOptions = (compact) =>
  buildOptions(
    {
      chart: { type: "pie" },
      title: { text: null },
      tooltip: { pointFormat: "<b>{point.percentage:.1f}%</b>" },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: "pointer",
          dataLabels: { enabled: true, style: { fontSize: compact ? "10px" : "11px" } },
          showInLegend: false,
          size: compact ? "75%" : "80%",
        },
      },
      series: [
        {
          name: "Leads",
          colorByPoint: true,
          data: [
            { name: "Converted", y: 34, color: "#43a047" },
            { name: "In Progress", y: 41, color: "#1976d2" },
            { name: "Lost", y: 25, color: "#e53935" },
          ],
        },
      ],
      credits: { enabled: false },
    },
    compact
  );

const revenueOptions = (compact) =>
  buildOptions(
    {
      chart: { type: "spline" },
      title: { text: null },
      xAxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
      yAxis: { title: { text: null }, min: 0, gridLineColor: "#f0f0f0" },
      legend: { enabled: false },
      series: [
        {
          name: "Revenue",
          color: "#5e35b1",
          data: [28, 35, 42, 38, 52, 61],
          marker: { radius: 4 },
          lineWidth: 2.5,
        },
      ],
      credits: { enabled: false },
    },
    compact
  );

const chartCardStyle = {
  height: "100%",
  border: "1px solid #eef2f6",
  borderRadius: 8,
  boxShadow: "none",
};

const ChartCard = ({ title, children }) => (
  <Card elevation={0} className="p-16" style={chartCardStyle}>
    <Typography
      variant="body2"
      className="text-primary"
      style={{ fontWeight: 600, marginBottom: 8, fontSize: 13 }}
    >
      {title}
    </Typography>
    {children}
  </Card>
);

ChartCard.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

const DummyDashboardCharts = ({ compact }) => (
  <Grid container spacing={2}>
    <Grid item xs={12} md={6}>
      <ChartCard title="Pipeline by Stage">
        <HighchartsReact highcharts={Highcharts} options={pipelineOptions(compact)} />
      </ChartCard>
    </Grid>
    <Grid item xs={12} md={6}>
      <ChartCard title="Revenue Trend">
        <HighchartsReact highcharts={Highcharts} options={revenueOptions(compact)} />
      </ChartCard>
    </Grid>
    <Grid item xs={12} md={7}>
      <ChartCard title="Weekly Activity">
        <HighchartsReact highcharts={Highcharts} options={activityOptions(compact)} />
      </ChartCard>
    </Grid>
    <Grid item xs={12} md={5}>
      <ChartCard title="Lead Conversion">
        <HighchartsReact highcharts={Highcharts} options={conversionOptions(compact)} />
      </ChartCard>
    </Grid>
  </Grid>
);

DummyDashboardCharts.propTypes = {
  compact: PropTypes.bool,
};

DummyDashboardCharts.defaultProps = {
  compact: false,
};

export default DummyDashboardCharts;
