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
          <h4>MERCHANT ID</h4>
          <span>{virtualAccountData?.merchantid}</span>
        </div>
        <div>
          <h4>ACCOUNT</h4>
          <span>{virtualAccountData?.account}</span>
        </div>
        <div>
          <h4>ACCOUNT NAME</h4>
          <span>{virtualAccountData?.account_name}</span>
        </div>

        <div>
          <h4>MERCHANT NAME</h4>
          <span>{virtualAccountData?.merchant_name}</span>
        </div>
        <div>
          <h4>BANK TRANSFER CLIENT</h4>
          <span>{virtualAccountData?.bank_transfer_client}</span>
        </div>
        <div>
          <h4>BANK NAME</h4>
          <span>{virtualAccountData?.bank_name}</span>
        </div>
        <div>
          <h4>ACCOUNT TYPE</h4>
          <span>{virtualAccountData?.account_type}</span>
        </div>
        <div>
          <h4>TID</h4>
          <span>{virtualAccountData?.tid}</span>
        </div>
        <div>
          <h4>COLLECTION ACCOUNT</h4>
          <span>{virtualAccountData?.collection_account}</span>
        </div>



       
      </StyledViewBody>
    </>
  );
};

export default View;
