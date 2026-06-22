import React from "react";
import { Grid, Typography, Box, Paper } from "@material-ui/core";
import CommanDateFilter from "../CommanDateFilter";
import PipelineSummary from "../SalesTab/PipelineSummary";
import MyOpenTasks from "../SummaryTab/MyOpenTasks";
import LatestActivity from "../ActivityTab/LatestActivity";
import SalesPerformance from "../SalesTab/SalesPerformance";
import DummyDashboardCharts from "./DummyDashboardCharts";
import DummyDashboardTasks from "./DummyDashboardTasks";
import DashboardStatCards from "./DashboardStatCards";

const SectionPanel = ({ title, subtitle, children, noPadding }) => (
  <Paper
    elevation={0}
    style={{
      border: "1px solid #e8edf2",
      borderRadius: 10,
      overflow: "hidden",
      backgroundColor: "#fff",
    }}
  >
    {(title || subtitle) && (
      <Box
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid #eef2f6",
          background: "linear-gradient(180deg, #fafbfc 0%, #ffffff 100%)",
        }}
      >
        {title && (
          <Typography variant="subtitle1" className="text-primary" style={{ fontWeight: 600 }}>
            {title}
          </Typography>
        )}
        {subtitle && (
          <Typography variant="caption" color="textSecondary" style={{ display: "block", marginTop: 2 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    )}
    <Box style={{ padding: noPadding ? 0 : "16px 20px 20px" }}>{children}</Box>
  </Paper>
);

const UserSummaryDashboard = () => (
  <Grid container spacing={3}>
    {/* Date range toolbar */}
    {/* <Grid item xs={12}>
      <SectionPanel noPadding>
        <Box style={{ padding: "12px 20px" }}>
          <CommanDateFilter />
        </Box>
      </SectionPanel> 
    </Grid> */}

    {/* KPI overview */}
    <Grid item xs={12}>
      <DashboardStatCards />
    </Grid>

    {/* Pipeline + Sales — side by side, compact charts */}
    <Grid item xs={12} lg={6}>
      <PipelineSummary compact />
    </Grid>
    <Grid item xs={12} lg={6}>
      <SalesPerformance compact />
    </Grid>

    {/* Operational row: tasks + activity */}
    <Grid item xs={12} lg={7}>
      <MyOpenTasks />
    </Grid>
    <Grid item xs={12} lg={5}>
      <LatestActivity />
    </Grid>

    {/* Preview analytics — woven into layout, not dumped at bottom */}
    <Grid item xs={12}>
      <SectionPanel
        title="Insights Preview"
        subtitle="Sample charts for UI preview — not connected to live data"
        noPadding
      >
        <Box style={{ padding: "8px 12px 16px" }}>
          <DummyDashboardCharts compact />
        </Box>
      </SectionPanel>
    </Grid>

    {/* Task discussions preview */}
    <Grid item xs={12}>
      <DummyDashboardTasks compact />
    </Grid>
  </Grid>
);

export default UserSummaryDashboard;
