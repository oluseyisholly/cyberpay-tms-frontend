import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { styled } from "@mui/material";
import { GETLOGOBYMERCHANTID } from "app/auth/Constants";
import CustomButton from "app/components/Button";
import { showToastError } from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import { useState, useEffect } from "react";
const StyledViewBody = styled("div")(() => ({
  paddingBlock: "20px",
  width: " 100%",

  "& div": {
    display: "flex",
    paddingBlock: "2px",
    justifyContent: "space-between",
    alignItem: "center",
    borderBottom: "solid 1px #d9d9d9",
  },

  "& h4": {
    margin: "0px",
  },
}));
const StyledPrintArea = styled("div")({
  "@media print": {
    visibility: "visible",
  },
});

const View = ({ transactionData }) => {
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");

  const extras = transactionData?.extras?.split("=");

  const handlePrint = () => {
    window.print();
  };

  const handleAllFilter = async () => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(
        `${GETLOGOBYMERCHANTID}${transactionData?.terminal_id}`,
        {}
      );

      setLogo(response?.data?.data?.download || "");
      setBankName(response?.data?.data?.bankname || "N/A");
    } catch (e) {
      console.error("API call error:", e); // Log the complete error

      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    }
  };
  useEffect(() => {
    if (transactionData?.terminal_id) {
      handleAllFilter();
    }
  }, [transactionData?.id]);

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ margin: "0px" }} className="receipt-title">
          <h3 style={{ margin: "10px" }}>{"Transactions Receipt"}</h3>
        </div>
        <div
          style={{
            margin: "0px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={
              logo
                ? `${process.env.REACT_APP_BASE_URL + "/"}${logo.replace(
                    "\\",
                    "/"
                  )}`
                : ""
            }
            alt="merchant logo"
            style={{ width: "80px" }}
          />
          <p style={{ margin: "0px" }}>{bankName}</p>
        </div>
        <div style={{ margin: "0px" }}>
          <p style={{ margin: "0px" }}>{transactionData?.merchantname}</p>
        </div>
      </div>
      <StyledModalHeader>
        <hr />
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>TERMINAL ID</h4>
          <span>{transactionData?.terminal_id}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{transactionData?.merchant_id}</span>
        </div>
        <div>
          <h4>DATE</h4>
          <span>{transactionData?.created_at}</span>
        </div>
        <div>
          <h4>TIME</h4>
          <span>
            {transactionData?.transaction_time
              ? transactionData?.transaction_time.slice(11, 16)
              : ""}
          </span>
        </div>
        <div>
          <h4>CARD TYPE</h4>
          <span>{transactionData?.card_type}</span>
        </div>
        <div>
          <h4>CARD EXPIRY</h4>
          <span>{transactionData?.card_expiry}</span>
        </div>
        <div>
          <h4>PAN</h4>
          <span>{transactionData?.hashed_pan}</span>
        </div>

        <div>
          <h4>CARD HOLDER</h4>
          <span>{transactionData?.card_holder}</span>
        </div>
        <div style={{ fontSize: "25px" }}>
          <h4>AMOUNT</h4>
          <span>
            <b>{transactionData?.amount}</b>
          </span>
        </div>
        <div
          style={{
            fontSize: "30px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <h4>{transactionData?.transactionstatus}</h4>
        </div>

        <div>
          <h4>RESPONSE CODE</h4>
          <span>
            {
              <CustomButton
                height={"22px"}
                text={
                  transactionData?.transactionstatus === "PENDING"
                    ? "91"
                    : transactionData?.response_code
                }
                minWidth="50px"
                color={
                  transactionData?.response_code == "00"
                    ? "success"
                    : transactionData?.response_code == ""
                    ? "secondary"
                    : "error"
                }
              />
            }
          </span>
        </div>
        <div>
          <h4>AUTH CODE</h4>
          <span>{transactionData?.auth_code}</span>
        </div>
        <div>
          <h4>STAN</h4>
          <span>{transactionData?.stan}</span>
        </div>
        <div>
          <h4>RRN</h4>
          <span>{transactionData?.rrn}</span>
        </div>

        {transactionData?.extras && (
          <div>
            <h4 style={{ textTransform: "uppercase" }}>{extras[0]}</h4>
            <span>{extras[1]}</span>
          </div>
        )}
      </StyledViewBody>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p style={{ margin: "5px" }}>Powered By CyberPay</p>
        <p style={{ margin: "5px" }}>possupport@cyberpay.net.ng</p>
        <p style={{ margin: "5px" }}>Thank You For Choosing Us.</p>
        <p>CyberPay</p>
      </div>
      <div
        className="no-print"
        style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
      >
        <CustomButton text="Print Receipt" onClick={handlePrint} />
      </div>
    </>
  );
};

export default View;
