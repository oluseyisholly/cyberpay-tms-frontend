import React from "react";
import { StyledModalHeader } from "app/views/styles";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { styled } from "@mui/material";
import CustomButton from "app/components/Button";
import { BorderBottom } from "@mui/icons-material";

const StyledViewBody = styled("div")(() => ({
  paddingBlock: "20px",
  width: " 100%",

  "& div": {
    display: "flex",
    paddingBlock: "2px",
    justifyContent: "space-between",
    alignItem: "center",
    borderBottom: "solid 1px #d9d9d9"
  },

  "& h4": {
    margin: '0px'
  },
}));

const View = ({ bankTransferData }) => {
  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{"View Call Home"}</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>ID</h4>
          <span>{bankTransferData?.id}</span>
        </div>
        <div>
          <h4>SERIAL NUMBER</h4>
          <span>{bankTransferData?.serial_number}</span>
        </div>
        <div>
          <h4>BATTERY LEVEL</h4>
          <span>{bankTransferData?.batteryLevel || "N/A"}</span>
        </div>
        <div>
          <h4>CHARGE STATUS</h4>
          <span>{bankTransferData?.chargeStatus}</span>
        </div>

        <div>
          <h4>PRINTER STATE</h4>
          <span>{bankTransferData?.printerState}</span>
        </div>
        <div>
          <h4>TERMINAL ID</h4>
          <span>{bankTransferData?.terminalId}</span>
        </div>
        <div>
          <h4>COMMS METHOD</h4>
          <span>{bankTransferData?.commsMethod}</span>
        </div>
        <div>
          <h4>CELL STATION INFORMATION</h4>
          <span>{bankTransferData?.cellStationInfo}</span>
        </div>
        <div>
          <h4>TERMINAL MODEL NAME</h4>
          <span>{bankTransferData?.terminalModelName}</span>
        </div>
        <div>
          <h4>TERMINAL MANUFACTURER</h4>
          <span>{bankTransferData?.manufacturer}</span>
        </div>

        <div>
          <h4>HAS BATTERY</h4>
          <span>{bankTransferData?.hadBattery}</span>
        </div>

        <div>
          <h4>SOFTWARE VERSION</h4>
          <span>{bankTransferData?.softwareVersion}</span>
        </div>

        <div>
          <h4>LAST TRANSACTION ATTEMPT TIME</h4>
          <span>{bankTransferData?.lastTransactionTime}</span>
        </div>

        <div>
          <h4>PROCESSED PADS</h4>
          <span>{bankTransferData?.pads}</span>
        </div>

        <div>
          <h4>DATE</h4>
          <span>{bankTransferData?.date}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{bankTransferData?.merchantId}</span>
        </div>

        <div>
          <h4>YEAR</h4>
          <span>{bankTransferData?.year}</span>
        </div>

        <div>
          <h4>MERCHANT NAME</h4>
          <span>{bankTransferData?.merchantName}</span>
        </div>

        
        
      </StyledViewBody>
    </>
  );
};

export default View;
