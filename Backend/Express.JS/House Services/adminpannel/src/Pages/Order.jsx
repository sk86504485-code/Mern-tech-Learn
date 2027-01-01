import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import {
  FaEye,
  FaSearch,
  FaUser,
  FaMapMarkerAlt,
  FaClipboardList,
  FaCheckCircle,
  FaRegCircle,
} from "react-icons/fa";

import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CSS/Orders.css";

const statusSteps = [
  "Pending",
  "Confirmed",
  "Assigned",
  "In Progress",
  "Completed",
];

const allStatus = [...statusSteps, "Cancelled"];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [show, setShow] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

 

  // Fetch Orders

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/book/getall`);
        console.log(response)
        setOrders(response.data.data);
        
        
      } catch (error) {
        setError("Failed to fetch orders");
      } finally {
        setFetching(false);
      }
    };

    fetchOrders();
  }, []);

  // Open Modal

  const handleView = (order) => {
    setSelectedOrder(order);
    setStatus(order.status);
    setError("");
    setShow(true);
  };

  // Close Modal

  const handleClose = () => {
    if (loading) return;

    setShow(false);
    setError("");
  };

  // Update Status

  const handleUpdateStatus = async () => {
    if (loading || !selectedOrder) return;

    try {
      setLoading(true);
      setError("");

      await axios.put(
        `http://localhost:4000/api/book/order/${selectedOrder._id}`,
        { status }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order._id === selectedOrder._id
            ? { ...order, status }
            : order
        )
      );

      setSelectedOrder((prev) => ({
        ...prev,
        status,
      }));

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to update status"
      );
    } finally {
      setLoading(false);
    }
  };

  // Date Format

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  // Status Class

  const statusClass = (value) =>
    String(value || "")
      .toLowerCase()
      .replaceAll(" ", "-");

  // Search and Filter
/*
  const filteredOrders = orders.filter((order) => {
    const query = search.toLowerCase();

    const matchSearch = [
      order.name,
      order.service,
      order.phone,
      order._id,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );

    const matchStatus =
      filter === "All" || order.status === filter;

    return matchSearch && matchStatus;
  });

  */
  const currentStep = statusSteps.indexOf(
    selectedOrder?.status
  );

  return (
    <div className="orders-page p-4 md:p-6">

      {/* Page Heading */}

      <div className="mb-5">
        <h2 className="text-2xl font-bold">
          Service Orders
        </h2>

        <p className="text-gray-500">
          Manage and track customer service bookings
        </p>
      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">

        {[
          {
            title: "Total Orders",
            count: orders.length,
            color: "text-gray-800",
          },
          {
            title: "Pending",
            count: orders.filter(
              (o) => o.status === "Pending"
            ).length,
            color: "text-yellow-600",
          },
          {
            title: "In Progress",
            count: orders.filter(
              (o) => o.status === "In Progress"
            ).length,
            color: "text-blue-600",
          },
          {
            title: "Completed",
            count: orders.filter(
              (o) => o.status === "Completed"
            ).length,
            color: "text-green-600",
          },
        ].map((item) => (
          <div className="order-card" key={item.title}>

            <p className="text-gray-500 text-sm">
              {item.title}
            </p>

            <h3 className={`text-3xl font-bold ${item.color}`}>
              {item.count}
            </h3>

          </div>
        ))}

      </div>

      {/* Search and Filter */}

      <div className="flex flex-wrap justify-between gap-3 mb-4">

        <div className="order-search">

          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <select
          className="order-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["All", ...allStatus].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      {!show && error && (
        <p className="text-red-600">{error}</p>
      )}

      {/* Orders Table */}

      <div className="order-table-wrapper">

        <table className="order-table">

          <thead>
            <tr>
              <th>S.No.</th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Service</th>
              <th>Booking Date</th>
              <th>Budget</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {fetching ? (
              <tr>
                <td colSpan={8} className="text-center">
                  Loading Orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center">
                  No Orders Found
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (

                <tr key={order._id}>

                  <td>{index + 1}</td>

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
                    ₹{order.budget}
                  </td>

                  <td>
                    <span
                      className={`order-badge ${statusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="order-view-btn"
                      onClick={() => handleView(order)}
                    >
                      <FaEye /> View
                    </button>
                  </td>

                </tr>

              ))
            )}

          </tbody>

        </table>

      </div>

      {/* Bootstrap Modal */}

      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered
        scrollable
        backdrop="static"
        keyboard={!loading}
        className="service-order-modal"
      >

        <Modal.Header closeButton={!loading}>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>

          {selectedOrder && (
            <>

              {/* Order Header */}

              <div className="order-modal-banner">

                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    Order ID
                  </p>

                  <p className="font-semibold break-all">
                    {selectedOrder._id}
                  </p>

                  <h3 className="text-xl font-bold">
                    {selectedOrder.service} Service
                  </h3>
                </div>

                <span
                  className={`order-badge ${statusClass(
                    selectedOrder.status
                  )}`}
                >
                  {selectedOrder.status}
                </span>

              </div>

              {/* Customer Details */}

              <section className="order-section">

                <h5>
                  <FaUser /> Customer Information
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {[
                    ["Full Name", selectedOrder.name],
                    ["Phone Number", selectedOrder.phone],
                    ["Email Address", selectedOrder.email],
                  ].map(([label, value]) => (

                    <div className="order-detail" key={label}>
                      <p>{label}</p>
                      <strong>{value || "N/A"}</strong>
                    </div>

                  ))}

                </div>

              </section>

              {/* Booking Details */}

              <section className="order-section">

                <h5>
                  <FaClipboardList /> Booking Information
                </h5>

                <div className="grid grid-cols-2 gap-4">

                  {[
                    ["Service", selectedOrder.service],
                    ["Budget", `₹${selectedOrder.budget}`],
                    ["Booking Date", formatDate(selectedOrder.date)],
                    ["Time Slot", selectedOrder.time],
                    ["Created Date", formatDate(selectedOrder.createAt)],
                    ["Status", selectedOrder.status],
                  ].map(([label, value]) => (

                    <div className="order-detail" key={label}>
                      <p>{label}</p>
                      <strong>{value || "N/A"}</strong>
                    </div>

                  ))}

                </div>

              </section>

              {/* Address Details */}

              <section className="order-section">

                <h5>
                  <FaMapMarkerAlt /> Service Address
                </h5>

                <div className="order-detail mb-3">
                  <p>Complete Address</p>
                  <strong>{selectedOrder.address}</strong>
                </div>

                <div className="grid grid-cols-2 gap-4">

                  {[
                    ["City", selectedOrder.city],
                    ["State", selectedOrder.state],
                    ["Pincode", selectedOrder.pincode],
                    ["Landmark", selectedOrder.landmark],
                  ].map(([label, value]) => (

                    <div className="order-detail" key={label}>
                      <p>{label}</p>
                      <strong>{value || "Not Provided"}</strong>
                    </div>

                  ))}

                </div>

              </section>

              {/* Order Tracking */}

              <section className="order-section">

                <h5>Order Tracking Status</h5>

                {selectedOrder.status === "Cancelled" ? (

                  <div className="bg-red-50 text-red-600 p-3 rounded-lg">
                    This order has been cancelled.
                  </div>

                ) : (

                  <div className="order-timeline">

                    {statusSteps.map((step, index) => (

                      <div
                        key={step}
                        className={`timeline-item ${
                          index <= currentStep ? "active" : ""
                        } ${
                          index < currentStep ? "done" : ""
                        }`}
                      >

                        <div className="timeline-icon">

                          {index <= currentStep ? (
                            <FaCheckCircle />
                          ) : (
                            <FaRegCircle />
                          )}

                        </div>

                        <div>
                          <strong>{step}</strong>

                          <p>
                            {index === currentStep
                              ? "Current Status"
                              : index < currentStep
                              ? "Completed"
                              : "Waiting"}
                          </p>
                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </section>

              {/* Update Status */}

              <section className="order-section">

                <h5>Update Order Status</h5>

                <select
                  className="order-select w-full"
                  value={status}
                  disabled={loading}
                  onChange={(e) => setStatus(e.target.value)}
                >

                  {allStatus.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

                {error && (
                  <p className="text-red-600 mt-2">{error}</p>
                )}

              </section>

            </>
          )}

        </Modal.Body>

        <Modal.Footer>

          <button
            className="order-close-btn"
            onClick={handleClose}
            disabled={loading}
          >
            Close
          </button>

          <button
            className="order-update-btn"
            onClick={handleUpdateStatus}
            disabled={
              loading ||
              !selectedOrder ||
              status === selectedOrder.status
            }
          >
            {loading ? "Updating..." : "Update Status"}
          </button>

        </Modal.Footer>

      </Modal>

    </div>
  );
};

export default Orders;