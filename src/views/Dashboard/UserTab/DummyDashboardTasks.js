import React from "react";
import PropTypes from "prop-types";
import {
  Card,
  Grid,
  Chip,
  Typography,
  Icon,
  Paper,
} from "@material-ui/core";

const DUMMY_TASKS = [
  {
    id: 1,
    name: "Follow up with Acme Corp proposal",
    owner: "Sarah Johnson",
    dueDate: "Jun 24",
    priority: "High",
    comments: [
      { author: "Sarah J.", text: "Sent revised pricing sheet. Awaiting response.", time: "2h ago" },
      { author: "Mike C.", text: "Budget approval expected by end of week.", time: "5h ago" },
    ],
  },
  {
    id: 2,
    name: "Schedule demo for TechStart Inc",
    owner: "Mike Chen",
    dueDate: "Jun 25",
    priority: "Medium",
    comments: [{ author: "Mike C.", text: "Contact prefers Thursday afternoon.", time: "1d ago" }],
  },
  {
    id: 3,
    name: "Prepare Q2 sales report",
    owner: "You",
    dueDate: "Jun 26",
    priority: "Medium",
    comments: [
      { author: "You", text: "Pipeline numbers updated. Need forecast section.", time: "3h ago" },
      { author: "Lisa P.", text: "Please include regional breakdown.", time: "6h ago" },
    ],
  },
];

const getPriorityColor = (priority) => {
  if (priority === "High") return "#e53935";
  if (priority === "Medium") return "#fb8c00";
  return "#43a047";
};

const TaskPreviewCard = ({ task }) => (
  <Paper
    elevation={0}
    style={{
      padding: "14px 16px",
      border: "1px solid #eef2f6",
      borderRadius: 8,
      height: "100%",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Grid container alignItems="center" justify="space-between" wrap="nowrap">
      <Grid item style={{ minWidth: 0, flex: 1 }}>
        <Typography variant="body2" style={{ fontWeight: 600, color: "#263238" }} noWrap>
          {task.name}
        </Typography>
        <Typography variant="caption" color="textSecondary">
          {task.owner} · Due {task.dueDate}
        </Typography>
      </Grid>
      <Chip
        size="small"
        label={task.priority}
        style={{
          backgroundColor: getPriorityColor(task.priority),
          color: "#fff",
          marginLeft: 8,
          fontSize: 10,
          height: 20,
          fontWeight: 600,
        }}
      />
    </Grid>

    <div style={{ marginTop: 10, flex: 1 }}>
      {task.comments.map((comment, i) => (
        <div
          key={i}
          style={{
            padding: "8px 10px",
            backgroundColor: "#f8fafc",
            borderRadius: 6,
            marginBottom: i < task.comments.length - 1 ? 6 : 0,
            borderLeft: "2px solid #1976d2",
          }}
        >
          <Typography variant="caption" style={{ fontWeight: 600, color: "#455a64" }}>
            {comment.author}
            <span style={{ fontWeight: 400, color: "#90a4ae", marginLeft: 6 }}>{comment.time}</span>
          </Typography>
          <Typography variant="caption" color="textSecondary" style={{ display: "block", marginTop: 2 }}>
            {comment.text}
          </Typography>
        </div>
      ))}
    </div>
  </Paper>
);

TaskPreviewCard.propTypes = {
  task: PropTypes.object.isRequired,
};

const DummyDashboardTasks = ({ compact }) => {
  const tasks = compact ? DUMMY_TASKS : DUMMY_TASKS;

  return (
    <Card
      elevation={0}
      style={{
        border: "1px solid #e8edf2",
        borderRadius: 10,
        overflow: "hidden",
      }}
    >
      <Grid
        container
        justify="space-between"
        alignItems="center"
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid #eef2f6",
          background: "linear-gradient(180deg, #fafbfc 0%, #ffffff 100%)",
        }}
      >
        <div>
          <Typography variant="subtitle1" className="text-primary" style={{ fontWeight: 600 }}>
            Task Discussions
          </Typography>
          <Typography variant="caption" color="textSecondary">
            Sample tasks with comments — preview only
          </Typography>
        </div>
        <Chip
          size="small"
          icon={<Icon style={{ fontSize: 14, color: "#1976d2" }}>forum</Icon>}
          label={`${tasks.length} threads`}
          style={{ backgroundColor: "#e3f2fd", color: "#1565c0", fontWeight: 600 }}
        />
      </Grid>

      <div style={{ padding: "16px 20px 20px" }}>
        <Grid container spacing={2}>
          {tasks.map((task) => (
            <Grid item xs={12} md={4} key={task.id}>
              <TaskPreviewCard task={task} />
            </Grid>
          ))}
        </Grid>
      </div>
    </Card>
  );
};

DummyDashboardTasks.propTypes = {
  compact: PropTypes.bool,
};

DummyDashboardTasks.defaultProps = {
  compact: false,
};

export default DummyDashboardTasks;
