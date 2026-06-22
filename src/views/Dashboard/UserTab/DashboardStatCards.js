import React from "react";
import PropTypes from "prop-types";
import { Card, Grid, Typography, Icon } from "@material-ui/core";
import { connect } from "react-redux";
import { compose } from "redux";

const formatCurrency = (value) => {
  const num = Number(value);
  if (!value && value !== 0) return "$0";
  if (Number.isNaN(num)) return "$0";
  return (
    "$" +
    num.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
  );
};

const getWinRate = (salesData) => {
  if (!salesData || !salesData.won || !salesData.won.length) {
    return "0%";
  }

  let totalWon = 0;
  salesData.won.forEach((won) => {
    totalWon += won[1];
  });

  if (salesData.totaloppamount > 0 && totalWon > 0) {
    return `${((totalWon * 100) / salesData.totaloppamount).toFixed(2)}%`;
  }

  return "0%";
};

const StatCard = ({ label, value, change, icon, color, bg }) => (
  <Card
    elevation={0}
    style={{
      padding: "18px 20px",
      height: "100%",
      border: "1px solid #e8edf2",
      borderRadius: 10,
      transition: "box-shadow 0.2s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    <Grid container alignItems="flex-start" justify="space-between" wrap="nowrap">
      <Grid item style={{ minWidth: 0 }}>
        <Typography
          variant="caption"
          style={{ fontWeight: 600, color: "#78909c", textTransform: "uppercase", letterSpacing: 0.4 }}
        >
          {label}
        </Typography>
        <Typography
          variant="h5"
          style={{ fontWeight: 700, marginTop: 6, color: "#263238", lineHeight: 1.2 }}
          noWrap
        >
          {value}
        </Typography>
        <Typography variant="caption" style={{ color, fontWeight: 600, marginTop: 6, display: "block" }}>
          {change}
        </Typography>
      </Grid>
      <Grid item>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon style={{ color, fontSize: 24 }}>{icon}</Icon>
        </div>
      </Grid>
    </Grid>
  </Card>
);

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  change: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  bg: PropTypes.string.isRequired,
};

const buildStatCards = (pipelineData, salesData) => {
  const totalValue =
    (pipelineData && pipelineData.totaloppamount) ||
    (salesData && salesData.totaloppamount) ||
    0;
  const totalWeighted = (pipelineData && pipelineData.totalOppWeight) || 0;
  const opportunities = (pipelineData && pipelineData.totalopportunities) || 0;
  const winRate = getWinRate(salesData);

  return [
    {
      label: "Total Value",
      value: formatCurrency(totalValue),
      change: "From pipeline summary",
      icon: "attach_money",
      color: "#1976d2",
      bg: "#e3f2fd",
    },
    {
      label: "Total Weighted",
      value: formatCurrency(totalWeighted),
      change: "From pipeline summary",
      icon: "trending_up",
      color: "#2e7d32",
      bg: "#e8f5e9",
    },
    {
      label: "Opportunities",
      value: String(opportunities),
      change: "Open in pipeline",
      icon: "business_center",
      color: "#ed6c02",
      bg: "#fff3e0",
    },
    {
      label: "Win Rate",
      value: winRate,
      change: "From sales performance",
      icon: "emoji_events",
      color: "#5e35b1",
      bg: "#ede7f6",
    },
  ];
};

const DashboardStatCards = ({ reportReducer }) => {
  const pipelineData =
    reportReducer.reportPipelineSummary &&
    reportReducer.reportPipelineSummary.data &&
    reportReducer.reportPipelineSummary.data.data;
  const salesData =
    reportReducer.reportsalesPerformance &&
    reportReducer.reportsalesPerformance.data &&
    reportReducer.reportsalesPerformance.data.data;
  const statCards = buildStatCards(pipelineData, salesData);

  return (
    <Grid container spacing={2}>
      {statCards.map((stat) => (
        <Grid item xs={12} sm={6} md={3} key={stat.label}>
          <StatCard {...stat} />
        </Grid>
      ))}
    </Grid>
  );
};

DashboardStatCards.propTypes = {
  reportReducer: PropTypes.object.isRequired,
};

const mapStateToProps = (state) => ({
  reportReducer: state.reportReducer,
});

export default compose(connect(mapStateToProps))(DashboardStatCards);
