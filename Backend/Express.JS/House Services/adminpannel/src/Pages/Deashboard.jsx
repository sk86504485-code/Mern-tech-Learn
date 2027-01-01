import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import dotenv from ''

import {
  FaShoppingBag,
  FaClock,
  FaCheckCircle,
  FaWallet,
  FaTools,
  FaEnvelope,
  FaSyncAlt,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./CSS/Dashboard.css";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [services, setServices] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);

 

  // Fetch Dashboard Data

  const fetchDashboard = async () => {
    setLoading(true);
    setErrors([]);

    /* enquire api*/
    try {
       const res = await axios.get('http://localhost:4000/api/contact/getAll')
       console.log(res)
       setEnquiries(res.data.contact)
    } catch (error) {
      console.log(error)
    }

    /* services */
     try {
        const res =await axios.get('http://localhost:4000/api/category/getall')
        console.log(res)
        setServices(res.data.category)
     } catch (error) {
      console.log(error);
      
     }
      /* Order */
      try {
        const res =await axios.get('http://localhost:4000/api/book/getall')
        console.log(res)
        setOrders(res.data.data)
      } catch (error) {
        console.log(error)
      }
       setLoading(false)
    
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Calculate Order Statistics

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const progressOrders = orders.filter(
    (order) => order.status === "In Progress"
  ).length;

  const confirmedOrders = orders.filter(
    (order) => order.status === "Confirmed"
  ).length;

  const assignedOrders = orders.filter(
    (order) => order.status === "Assigned"
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  const completedValue = orders
    .filter((order) => order.status === "Completed")
    .reduce(
      (total, order) =>
        total + (Number(order.budget) || 0),
      0
    );

  const newEnquiries = enquiries.filter(
    (item) => item.status?.toLowerCase() === "new"
  ).length;

  const formatMoney = (value) =>
    Number(value).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  // Summary Cards

  const stats = [
    {
      title: "Total Bookings",
      value: totalOrders,
      icon: FaShoppingBag,
      color: "blue",
      source: "Orders",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: FaClock,
      color: "orange",
      source: "Orders",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      icon: FaCheckCircle,
      color: "green",
      source: "Orders",
    },
    {
      title: "Completed Booking Value",
      value: formatMoney(completedValue),
      icon: FaWallet,
      color: "purple",
      source: "Orders",
    },
    {
      title: "Total Services",
      value: services.length,
      icon: FaTools,
      color: "cyan",
      source: "Services",
    },
    {
      title: "New Enquiries",
      value: newEnquiries,
      icon: FaEnvelope,
      color: "pink",
      source: "Enquiries",
    },
  ];

  // Order Status Pie Chart

  const statusData = [
    {
      name: "Pending",
      value: pendingOrders,
      color: "#f59e0b",
    },
    {
      name: "Confirmed",
      value: confirmedOrders,
      color: "#6366f1",
    },
    {
      name: "Assigned",
      value: assignedOrders,
      color: "#8b5cf6",
    },
    {
      name: "In Progress",
      value: progressOrders,
      color: "#3b82f6",
    },
    {
      name: "Completed",
      value: completedOrders,
      color: "#22c55e",
    },
    {
      name: "Cancelled",
      value: cancelledOrders,
      color: "#ef4444",
    },
  ];

  // Monthly Booking Chart - Last 6 Months

  const monthlyData = Array.from(
    { length: 6 },
    (_, index) => {
      const date = new Date();

      date.setDate(1);
      date.setMonth(date.getMonth() - (5 - index));

      const month = date.toLocaleString("en-IN", {
        month: "short",
      });

      const bookings = orders.filter((order) => {
        const created = new Date(order.createAt);

        return (
          created.getMonth() === date.getMonth() &&
          created.getFullYear() === date.getFullYear()
        );
      }).length;

      return { month, bookings };
    }
  );

  // Popular Services

  const serviceCounts = orders.reduce((acc, order) => {
    const service = order.service || "Other";

    acc[service] = (acc[service] || 0) + 1;

    return acc;
  }, {});

  const popularServices = Object.entries(serviceCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Recent Bookings

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createAt) - new Date(a.createAt)
    )
    .slice(0, 5);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        })
      : "N/A";

  return (
    <div className="dashboard-page p-4 md:p-6">

      {/* Dashboard Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

        <div>
          <h2 className="text-2xl font-bold">
            Dashboard Overview
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Welcome back, Admin! Manage your business.
          </p>
        </div>

        <button
          className="dashboard-refresh"
          onClick={fetchDashboard}
          disabled={loading}
        >
          <FaSyncAlt
            className={loading ? "animate-spin" : ""}
          />

          {loading ? "Loading..." : "Refresh"}
        </button>

      </div>

      {errors.length > 0 && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
          Unable to refresh: {errors.join(", ")}
        </div>
      )}

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="dashboard-stat-card"
              key={item.title}
            >

              <div>
                <p className="text-gray-500 text-sm">
                  {item.title}
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {loading
                    ? "..."
                    : errors.includes(item.source)
                    ? "N/A"
                    : item.value}
                </h3>
              </div>

              <div
                className={`dashboard-stat-icon ${item.color}`}
              >
                <Icon />
              </div>

            </div>
          );
        })}

      </div>

      {/* Charts Section */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">

        {/* Monthly Booking Chart */}

        <div className="dashboard-panel xl:col-span-2">

          <h5>Booking Analytics</h5>

          <p className="text-gray-500 text-sm mb-4">
            Service bookings over the last 6 months
          </p>

          <div className="dashboard-chart">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={monthlyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />

                <Bar
                  dataKey="bookings"
                  name="Bookings"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Order Status Chart */}

        <div className="dashboard-panel">

          <h5>Order Status</h5>

          <p className="text-gray-500 text-sm">
            Current booking distribution
          </p>

          <div className="dashboard-pie-chart">

            {totalOrders > 0 ? (

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={statusData.filter(
                      (item) => item.value > 0
                    )}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >

                    {statusData
                      .filter((item) => item.value > 0)
                      .map((item) => (
                        <Cell
                          key={item.name}
                          fill={item.color}
                        />
                      ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                No booking data
              </div>
            )}

          </div>

          <div className="grid grid-cols-2 gap-3">

            {statusData.map((item) => (
              <div
                className="flex items-center gap-2 text-xs"
                key={item.name}
              >

                <span
                  className="dashboard-status-dot"
                  style={{ background: item.color }}
                />

                <span>{item.name}</span>

                <strong className="ml-auto">
                  {item.value}
                </strong>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Popular Services and Performance */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

        <div className="dashboard-panel">

          <h5>Popular Services</h5>

          <p className="text-gray-500 text-sm mb-4">
            Most booked services
          </p>

          {popularServices.length === 0 && (
            <p className="text-gray-400">
              No service bookings found
            </p>
          )}

          {popularServices.map((item) => (
            <div key={item.name} className="mb-4">

              <div className="flex justify-between text-sm mb-2">

                <span className="font-medium">
                  {item.name}
                </span>

                <span className="text-gray-500">
                  {item.count} Orders
                </span>

              </div>

              <div className="dashboard-progress">

                <div
                  style={{
                    width: `${
                      (item.count /
                        popularServices[0].count) * 100
                    }%`,
                  }}
                />

              </div>

            </div>
          ))}

        </div>

        {/* Booking Performance */}

        <div className="dashboard-panel">

          <h5>Booking Performance</h5>

          <p className="text-gray-500 text-sm mb-4">
            Overall service completion statistics
          </p>

          {[
            {
              name: "Completion Rate",
              value: completedOrders,
              color: "#22c55e",
            },
            {
              name: "Pending Rate",
              value: pendingOrders,
              color: "#f59e0b",
            },
            {
              name: "Cancellation Rate",
              value: cancelledOrders,
              color: "#ef4444",
            },
          ].map((item) => {
            const percentage = totalOrders
              ? ((item.value / totalOrders) * 100).toFixed(1)
              : 0;

            return (
              <div className="mb-5" key={item.name}>

                <div className="flex justify-between mb-2">

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>

                  <strong>{percentage}%</strong>

                </div>

                <div className="dashboard-progress">

                  <div
                    style={{
                      width: `${percentage}%`,
                      background: item.color,
                    }}
                  />

                </div>

              </div>
            );
          })}

        </div>

      </div>

      {/* Recent Orders Table */}

      <div className="dashboard-panel">

        <div className="flex items-center justify-between gap-3 mb-4">

          <div>
            <h5>Recent Bookings</h5>

            <p className="text-gray-500 text-sm">
              Latest customer service orders
            </p>
          </div>

          <Link
            to="/admin/orders"
            className="dashboard-view-all"
          >
            View All Orders
          </Link>

        </div>

        <div className="overflow-x-auto">

          <table className="dashboard-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Service</th>
                <th>Booking Date</th>
                <th>Budget</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center">
                    {loading
                      ? "Loading orders..."
                      : "No orders found"}
                  </td>
                </tr>
              )}

              {recentOrders.map((order) => (
                <tr key={order._id}>

                  <td>
                    #{order._id.slice(-6).toUpperCase()}
                  </td>

                  <td>
                    <p className="font-semibold mb-1">
                      {order.name}
                    </p>

                    <span className="text-xs text-gray-500">
                      {order.phone}
                    </span>
                  </td>

                  <td>{order.service}</td>

                  <td>{formatDate(order.date)}</td>

                  <td className="font-semibold">
                    {formatMoney(order.budget)}
                  </td>

                  <td>
                    <span
                      className={`dashboard-badge ${
                        order.status
                          ?.toLowerCase()
                          .replaceAll(" ", "-")
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;