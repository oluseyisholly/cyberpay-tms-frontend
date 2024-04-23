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

const View = ({ callHomeData }) => {
  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{"View Call Home"}</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>ID</h4>
          <span>{callHomeData?.id}</span>
        </div>
        <div>
          <h4>SERIAL NUMBER</h4>
          <span>{callHomeData?.serial_number}</span>
        </div>
        <div>
          <h4>BATTERY LEVEL</h4>
          <span>{callHomeData?.batteryLevel || "N/A"}</span>
        </div>
        <div>
          <h4>CHARGE STATUS</h4>
          <span>{callHomeData?.chargeStatus}</span>
        </div>

        <div>
          <h4>PRINTER STATE</h4>
          <span>{callHomeData?.printerState}</span>
        </div>
        <div>
          <h4>TERMINAL ID</h4>
          <span>{callHomeData?.terminalId}</span>
        </div>
        <div>
          <h4>COMMS METHOD</h4>
          <span>{callHomeData?.commsMethod}</span>
        </div>
        <div>
          <h4>CELL STATION INFORMATION</h4>
          <span>{callHomeData?.cellStationInfo}</span>
        </div>
        <div>
          <h4>TERMINAL MODEL NAME</h4>
          <span>{callHomeData?.terminalModelName}</span>
        </div>
        <div>
          <h4>TERMINAL MANUFACTURER</h4>
          <span>{callHomeData?.manufacturer}</span>
        </div>

        <div>
          <h4>HAS BATTERY</h4>
          <span>{callHomeData?.hadBattery}</span>
        </div>

        <div>
          <h4>SOFTWARE VERSION</h4>
          <span>{callHomeData?.softwareVersion}</span>
        </div>

        <div>
          <h4>LAST TRANSACTION ATTEMPT TIME</h4>
          <span>{callHomeData?.lastTransactionTime}</span>
        </div>

        <div>
          <h4>PROCESSED PADS</h4>
          <span>{callHomeData?.pads}</span>
        </div>

        <div>
          <h4>DATE</h4>
          <span>{callHomeData?.date}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{callHomeData?.merchantId}</span>
        </div>

        <div>
          <h4>YEAR</h4>
          <span>{callHomeData?.year}</span>
        </div>

        <div>
          <h4>MERCHANT NAME</h4>
          <span>{callHomeData?.merchantName}</span>
        </div>

        
        
      </StyledViewBody>
    </>
  );
};

export default View;
