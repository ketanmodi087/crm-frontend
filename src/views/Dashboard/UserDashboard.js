import React from "react";
import PropTypes from "prop-types";
import { Tabs, Tab, Box, Typography } from "@material-ui/core";
import GoalsDashboard from "./GoalsTab/GoalsDashboard";
import UserSummaryDashboard from "./UserTab/UserSummaryDashboard";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`user-tabpanel-${index}`}
      aria-labelledby={`user-tab-${index}`}
      {...other}
    >
      {value === index && <Box style={{ padding: "20px 16px 32px" }}>{children}</Box>}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `user-tab-${index}`,
    "aria-controls": `user-tabpanel-${index}`,
  };
}

export default function UserDashboard() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="v_scroll ml-50 mt-16 tab_card">
      <Box
        style={{
          padding: "20px 24px 0",
          borderBottom: "1px solid #eef2f6",
          background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 60%)",
        }}
      >
        <Typography variant="h5" className="text-primary" style={{ fontWeight: 700, marginBottom: 4 }}>
          My Dashboard
        </Typography>
        <Typography variant="body2" color="textSecondary" style={{ marginBottom: 16 }}>
          Track pipeline, tasks, and team activity at a glance
        </Typography>

        {/* <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          scrollButtons="auto"
          className="tab_selected_color"
          variant="scrollable"
        >
          <Tab label="Summary" {...a11yProps(0)} />
          <Tab label="Goal" {...a11yProps(1)} />
        </Tabs> */}
      </Box>

      <TabPanel value={value} index={0} className="h-100">
        <UserSummaryDashboard />
      </TabPanel>
      <TabPanel value={value} index={1} className="h-100">
        <GoalsDashboard />
      </TabPanel>
    </div>
  );
}
