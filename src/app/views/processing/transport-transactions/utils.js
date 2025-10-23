export const formatSeats = (seats) => {
  if (!seats) return "N/A";

  if (Array.isArray(seats)) {
    return seats.join(", ");
  }

  if (typeof seats === "object") {
    return Object.entries(seats)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: ${value.join("/")}`;
        }
        return `${key}: ${value}`;
      })
      .join(" | ");
  }

  return String(seats);
};

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return "success";
    case "pending":
      return "warning";
    case "failed":
      return "error";
    case "refunded":
      return "info";
    default:
      return "primary";
  }
};
