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

  console.log(transactionData);
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");
  const handlePrint = () => {
    window.print();
  };

  const handleAllFilter = async () => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(
        `${GETLOGOBYMERCHANTID}${transactionData?.bank_merchant?.tid}`,
        {}
      );

      console.log(response);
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
    if (transactionData?.id) {
      handleAllFilter();
    }
  }, [transactionData?.id]);

  console.log(logo.replace("\\", "/"));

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
            style={{ width: "120px" }}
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
          <span>{transactionData?.bank_merchant?.tid}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{transactionData?.bank_merchant?.merchantid}</span>
        </div>
        <div>
          <h4>DATE</h4>
          <span>{transactionData?.paid_at}</span>
        </div>
        
        <div>
          <h4>ACCOUNT NUMBER</h4>
          <span>{transactionData?.account}</span>
        </div>
        <div>
          <h4>PAYER'S ACCOUNT NUMBER</h4>
          <span>{transactionData?.payer_account_number}</span>
        </div>
        <div>
          <h4>PAYER'S ACCOUNT NAME</h4>
          <span>{transactionData?.payer_account_name}</span>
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
          <h4>{'Successful'}</h4>
        </div>

        <div>
          <h4>RESPONSE CODE</h4>
          <span>
            {
              <CustomButton
                height={"22px"}
                text={"00"}
                minWidth="50px"
                color={"success"}
              />
            }
          </span>
        </div>
        <div>
          <h4>REFERENCE</h4>
          <span>{transactionData?.reference}</span>
        </div>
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
