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

const View = ({ transactionData }) => {
  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{"View Transactions"}</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>ID</h4>
          <span>{transactionData?.id}</span>
        </div>
        <div>
          <h4>STAN</h4>
          <span>{transactionData?.stan}</span>
        </div>
        <div>
          <h4>EXTRAS</h4>
          <span>{transactionData?.extras || "N/A"}</span>
        </div>
        <div>
          <h4>PAYMENT METHOD</h4>
          <span>{transactionData?.paymentmethod}</span>
        </div>

        <div>
          <h4>AID</h4>
          <span>{transactionData?.aid}</span>
        </div>
        <div>
          <h4>CARD EXPIRY</h4>
          <span>{transactionData?.card_expiry}</span>
        </div>
        <div>
          <h4>CARD HOLDER</h4>
          <span>{transactionData?.card_holder}</span>
        </div>
        <div>
          <h4>CARD TYPE</h4>
          <span>{transactionData?.card_type}</span>
        </div>
        <div>
          <h4>MID</h4>
          <span>{transactionData?.mid}</span>
        </div>
        <div>
          <h4>HASHED PAN</h4>
          <span>{transactionData?.hashed_pan}</span>
        </div>

        <div>
          <h4>MASKED PAN</h4>
          <span>{transactionData?.masked_pan}</span>
        </div>

        <div>
          <h4>RRN</h4>
          <span>{transactionData?.rrn}</span>
        </div>

        <div>
          <h4>AUTH CODE</h4>
          <span>{transactionData?.auth_code}</span>
        </div>

        <div>
          <h4>AMOUNT</h4>
          <span>{transactionData?.amount}</span>
        </div>

        <div>
          <h4>DATE TRANS</h4>
          <span>{transactionData?.date_trans}</span>
        </div>

        <div>
          <h4>MTI</h4>
          <span>{transactionData?.mti}</span>
        </div>

        <div>
          <h4>PROCESSING CODE</h4>
          <span>{transactionData?.processing_code}</span>
        </div>

        <div>
          <h4>RESPONSE CODE</h4>
          <span>
            {
              <CustomButton
                height={"22px"}
                text={transactionData?.response_code}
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
          <h4>TAP</h4>
          <span>{transactionData?.tap}</span>
        </div>

        <div>
          <h4>RESPONSE RECIEVED</h4>
          <span>{transactionData?.response_received}</span>
        </div>

        <div>
          <h4>RECIEPT PRINTED</h4>
          <span>{transactionData?.receipt_printed}</span>
        </div>

        <div>
          <h4>VALIDATION METHOD</h4>
          <span>{transactionData?.validation_method}</span>
        </div>

        <div>
          <h4>TERMINAL ID</h4>
          <span>{transactionData?.terminal_id}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{transactionData?.merchant_id}</span>
        </div>

        <div>
          <h4>MERCHANT PIN USED</h4>
          <span>{transactionData?.merchant_pin_used}</span>
        </div>

        <div>
          <h4>YEAR</h4>
          <span>{transactionData?.year}</span>
        </div>

         <div>
          <h4>MERCHANT NAME</h4>
          <span>{transactionData?.merchantname}</span>
        </div>

        <div>
          <h4>ISSUING BANK</h4>
          <span>{transactionData?.issuingbank}</span>
        </div>

        <div>
          <h4>TRANSACTION STATUS</h4>
          <span>{transactionData?.transactionstatus}</span>
        </div>

        <div>
          <h4>TXN ID</h4>
          <span>{transactionData?.txn_id}</span>
        </div>

        <div>
          <h4>PLAIN AMOUNT</h4>
          <span>{transactionData?.plain_amount}</span>
        </div>
       
        <div>
          <h4>TRANSACTION TIME</h4>
          <span>{transactionData?.transaction_time}</span>
        </div>
        <div>
          <h4>CREATED AT</h4>
          <span>{transactionData?.created_at}</span>
        </div>
        
      </StyledViewBody>
    </>
  );
};

export default View;
