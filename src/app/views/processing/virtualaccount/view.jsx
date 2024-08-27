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

const View = ({ virtualAccountData }) => {
  return (
    <>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{"View virtualAccounts"}</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>ID</h4>
          <span>{virtualAccountData?.id}</span>
        </div>
        <div>
          <h4>STAN</h4>
          <span>{virtualAccountData?.stan}</span>
        </div>
        <div>
          <h4>EXTRAS</h4>
          <span>{virtualAccountData?.extras || "N/A"}</span>
        </div>
        <div>
          <h4>PAYMENT METHOD</h4>
          <span>{virtualAccountData?.paymentmethod}</span>
        </div>

        <div>
          <h4>AID</h4>
          <span>{virtualAccountData?.aid}</span>
        </div>
        <div>
          <h4>CARD EXPIRY</h4>
          <span>{virtualAccountData?.card_expiry}</span>
        </div>
        <div>
          <h4>CARD HOLDER</h4>
          <span>{virtualAccountData?.card_holder}</span>
        </div>
        <div>
          <h4>CARD TYPE</h4>
          <span>{virtualAccountData?.card_type}</span>
        </div>
        <div>
          <h4>MID</h4>
          <span>{virtualAccountData?.mid}</span>
        </div>
        <div>
          <h4>HASHED PAN</h4>
          <span>{virtualAccountData?.hashed_pan}</span>
        </div>

        <div>
          <h4>MASKED PAN</h4>
          <span>{virtualAccountData?.masked_pan}</span>
        </div>

        <div>
          <h4>RRN</h4>
          <span>{virtualAccountData?.rrn}</span>
        </div>

        <div>
          <h4>AUTH CODE</h4>
          <span>{virtualAccountData?.auth_code}</span>
        </div>

        <div>
          <h4>AMOUNT</h4>
          <span>{virtualAccountData?.amount}</span>
        </div>

        <div>
          <h4>DATE TRANS</h4>
          <span>{virtualAccountData?.date_trans}</span>
        </div>

        <div>
          <h4>MTI</h4>
          <span>{virtualAccountData?.mti}</span>
        </div>

        <div>
          <h4>PROCESSING CODE</h4>
          <span>{virtualAccountData?.processing_code}</span>
        </div>

        <div>
          <h4>RESPONSE CODE</h4>
          <span>
            {
              <CustomButton
                height={"22px"}
                text={virtualAccountData?.response_code}
                minWidth="50px"
                color={
                  virtualAccountData?.response_code == "00"
                    ? "success"
                    : virtualAccountData?.response_code == ""
                    ? "secondary"
                    : "error"
                }
              />
            }
          </span>
        </div>

        <div>
          <h4>TAP</h4>
          <span>{virtualAccountData?.tap}</span>
        </div>

        <div>
          <h4>RESPONSE RECIEVED</h4>
          <span>{virtualAccountData?.response_received}</span>
        </div>

        <div>
          <h4>RECIEPT PRINTED</h4>
          <span>{virtualAccountData?.receipt_printed}</span>
        </div>

        <div>
          <h4>VALIDATION METHOD</h4>
          <span>{virtualAccountData?.validation_method}</span>
        </div>

        <div>
          <h4>TERMINAL ID</h4>
          <span>{virtualAccountData?.terminal_id}</span>
        </div>

        <div>
          <h4>MERCHANT ID</h4>
          <span>{virtualAccountData?.merchant_id}</span>
        </div>

        <div>
          <h4>MERCHANT PIN USED</h4>
          <span>{virtualAccountData?.merchant_pin_used}</span>
        </div>

        <div>
          <h4>YEAR</h4>
          <span>{virtualAccountData?.year}</span>
        </div>

         <div>
          <h4>MERCHANT NAME</h4>
          <span>{virtualAccountData?.merchantname}</span>
        </div>

        <div>
          <h4>ISSUING BANK</h4>
          <span>{virtualAccountData?.issuingbank}</span>
        </div>

        <div>
          <h4>virtualAccount STATUS</h4>
          <span>{virtualAccountData?.virtualAccountstatus}</span>
        </div>

        <div>
          <h4>TXN ID</h4>
          <span>{virtualAccountData?.txn_id}</span>
        </div>

        <div>
          <h4>PLAIN AMOUNT</h4>
          <span>{virtualAccountData?.plain_amount}</span>
        </div>
       
        <div>
          <h4>virtualAccount TIME</h4>
          <span>{virtualAccountData?.virtualAccount_time}</span>
        </div>
        <div>
          <h4>CREATED AT</h4>
          <span>{virtualAccountData?.created_at}</span>
        </div>
        
      </StyledViewBody>
    </>
  );
};

export default View;
