import * as React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

// Status dot component
const StatusDot = ({ color }: { color: string }) => (
  <View style={[styles.statusDot, { backgroundColor: color }]} />
);

// Trend row component
const TrendRow = ({ month, value, color }: { month: string; value: number; color: string }) => (
  <View style={styles.trendRow}>
    <Text style={{ fontSize: 14, color: "#333" }}>{month}</Text>
    <Text style={{ fontSize: 14, fontWeight: "bold", color }}>{value}</Text>
  </View>
);

export default function FullFactoryDashboard() {
  const { width } = Dimensions.get("window");

  // Responsive columns
  let numColumns = 1;
  if (width >= 600 && width < 900) numColumns = 2;
  else if (width >= 900 && width < 1200) numColumns = 3;
  else if (width >= 1200) numColumns = 4;

  const cardWidth = width / numColumns - 20;

  // Dashboard data
  const dashboardData = [
    {
      title: "Stock Levels",
      metrics: [
        { label: "Raw Materials", value: 500, status: "OK" },
        { label: "Finished Goods", value: 700, status: "Low" },
      ],
      bgColor: "#FFEBEE",
      fgColor: "#B71C1C",
    },
    {
      title: "Purchase Orders",
      metrics: [
        { label: "Pending", value: 10, status: "Delayed" },
        { label: "Approved", value: 25, status: "On Time" },
      ],
      bgColor: "#E8F5E9",
      fgColor: "#1B5E20",
    },
    {
      title: "Sales Orders",
      metrics: [
        { label: "Pending", value: 8, status: "On Time" },
        { label: "Shipped", value: 20, status: "Completed" },
      ],
      bgColor: "#E3F2FD",
      fgColor: "#0D47A1",
    },
    {
      title: "Employees",
      metrics: [
        { label: "Active", value: 12, status: "OK" },
        { label: "On Leave", value: 3, status: "Info" },
      ],
      bgColor: "#FFF3E0",
      fgColor: "#E65100",
    },
    {
      title: "Machine Status",
      metrics: [
        { label: "Running", value: 6, status: "OK" },
        { label: "Idle", value: 2, status: "Warning" },
        { label: "Maintenance", value: 1, status: "Alert" },
      ],
      bgColor: "#F3E5F5",
      fgColor: "#4A148C",
    },
    {
      title: "Payments",
      metrics: [
        { label: "Pending", value: 1500, status: "Low" },
        { label: "Completed", value: 10000, status: "OK" },
      ],
      bgColor: "#FFFDE7",
      fgColor: "#F57F17",
    },
    {
      title: "Factory Performance",
      metrics: [
        { label: "Efficiency", value: 85, status: "OK" },
        { label: "Downtime", value: 3, status: "Warning" },
      ],
      bgColor: "#E0F7FA",
      fgColor: "#006064",
    },
    {
      title: "Monthly Trends",
      trends: {
        purchases: [500, 700, 800, 600, 750, 900],
        sales: [400, 650, 700, 550, 720, 850],
        production: [600, 800, 850, 700, 800, 950],
        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      },
      bgColor: "#F1F8E9",
      fgColor: "#33691E",
    },
  ];

  const statusColors: { [key: string]: string } = {
    OK: "#4caf50",
    Low: "#ff9800",
    Warning: "#ffc107",
    Alert: "#f44336",
    Delayed: "#ff5722",
    Info: "#2196f3",
    "On Time": "#4caf50",
    Completed: "#4caf50",
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 10 }}>
      <Text style={styles.title}>Factory Dashboard</Text>
      <View style={styles.grid}>
        {dashboardData.map((item, idx) => (
          <View
            key={idx}
            style={[styles.card, { width: cardWidth, backgroundColor: item.bgColor }]}
          >
            <Text style={[styles.cardTitle, { color: item.fgColor }]}>{item.title}</Text>

            {/* Metrics */}
            {item.metrics &&
              item.metrics.map((metric, i) => (
                <View key={i} style={styles.metricRow}>
                  <Text style={[styles.metricLabel, { color: item.fgColor }]}>
                    {metric.label}:
                  </Text>
                  <View style={styles.metricValueContainer}>
                    <Text style={[styles.metricValue, { color: item.fgColor }]}>
                      {metric.value}
                    </Text>
                    <StatusDot color={statusColors[metric.status]} />
                  </View>
                </View>
              ))}

            {/* Trends */}
            {item.trends &&
              ["purchases", "sales", "production"].map((key: string) => (
                <View key={key} style={{ marginTop: 10 }}>
                  <Text style={{ fontSize: 16, fontWeight: "bold", color: item.fgColor }}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}:
                  </Text>
                  {item.trends[key].map((value: number, i: number) => (
                    <TrendRow
                      key={i}
                      month={item.trends.months[i]}
                      value={value}
                      color={item.fgColor}
                    />
                  ))}
                </View>
              ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    minHeight: 220,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  metricLabel: {
    fontSize: 16,
  },
  metricValueContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  metricValue: {
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 6,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  trendRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
});
