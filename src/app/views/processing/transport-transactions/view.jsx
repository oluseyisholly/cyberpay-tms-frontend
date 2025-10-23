import React from "react";
import { styled } from "@mui/material";
import { StyledModalHeader, StyledViewBody } from "app/views/styles";
import { formartToNaira, seperateDateTime } from "app/utils/utils";
import CustomButton from "app/components/Button";
import { formatSeats, getStatusColor } from "./utils";

const SectionHeader = styled("section")(() => ({
  marginTop: "16px",
  marginBottom: "8px",
  "& h3": {
    margin: 0,
    fontSize: "18px",
    fontWeight: 600,
  },
}));

const Value = styled("span")(() => ({
  textTransform: "none",
}));

const View = ({ transaction }) => {
  if (!transaction) {
    return null;
  }

  return (
    <div>
      <StyledModalHeader>
        <h3>Transport Transaction</h3>
      </StyledModalHeader>
      <hr />
      <StyledViewBody>
        <SectionHeader>
          <h3>Trip Details</h3>
        </SectionHeader>
        <div>
          <h4>Transaction ID</h4>
          <Value>{transaction.id}</Value>
        </div>
        <div>
          <h4>Merchant ID</h4>
          <Value>{transaction.merchantid}</Value>
        </div>
        <div>
          <h4>Terminal ID</h4>
          <Value>{transaction.terminalid}</Value>
        </div>
        <div>
          <h4>Schedule ID</h4>
          <Value>{transaction.scheduleid || "N/A"}</Value>
        </div>
        <div>
          <h4>Departure Date</h4>
          <Value>{transaction.departure_date}</Value>
        </div>
        <div>
          <h4>Seats</h4>
          <Value>{formatSeats(transaction.seats)}</Value>
        </div>
        <SectionHeader>
          <h3>Customer</h3>
        </SectionHeader>
        <div>
          <h4>Name</h4>
          <Value>{transaction.customer_name}</Value>
        </div>
        <div>
          <h4>Email</h4>
          <Value>{transaction.customer_email || "N/A"}</Value>
        </div>
        <div>
          <h4>Phone</h4>
          <Value>{transaction.customer_phone || "N/A"}</Value>
        </div>
        <div>
          <h4>Date of Birth</h4>
          <Value>{transaction.customer_dob || "N/A"}</Value>
        </div>
        <div>
          <h4>Username</h4>
          <Value>{transaction.customer_username || "N/A"}</Value>
        </div>
        <SectionHeader>
          <h3>Payment</h3>
        </SectionHeader>
        <div>
          <h4>Payment Method</h4>
          <Value>{transaction.paymentmethod}</Value>
        </div>
        <div>
          <h4>Amount</h4>
          <Value>{formartToNaira(transaction.amount)}</Value>
        </div>
        <div>
          <h4>Status</h4>
          <CustomButton
            text={transaction.payment_status}
            color={getStatusColor(transaction.payment_status)}
            variant="contained"
            height="28px"
            textColor="#ffffff"
          />
        </div>
        <div>
          <h4>Reference</h4>
          <Value>{transaction.reference || "N/A"}</Value>
        </div>
        <div>
          <h4>Invoice ID</h4>
          <Value>{transaction.invoice_id || "N/A"}</Value>
        </div>
        <div>
          <h4>Description</h4>
          <Value>{transaction.description || "N/A"}</Value>
        </div>
        <div>
          <h4>Seats (Sytics)</h4>
          <Value>{transaction.seats_from_sytics || "N/A"}</Value>
        </div>
        <SectionHeader>
          <h3>Audit</h3>
        </SectionHeader>
        <div>
          <h4>Created Date</h4>
          <Value>{seperateDateTime(transaction.created_at)}</Value>
        </div>
        <div>
          <h4>Created Time</h4>
          <Value>{seperateDateTime(transaction.created_at, "time")}</Value>
        </div>
        <div>
          <h4>Last Updated</h4>
          <Value>{seperateDateTime(transaction.updated_at)}</Value>
        </div>
        <div>
          <h4>Updated Time</h4>
          <Value>{seperateDateTime(transaction.updated_at, "time")}</Value>
        </div>
      </StyledViewBody>
    </div>
  );
};

export default View;
