import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { styled } from "@mui/material";
import Logo from "../../../../assets/zenith-bank.svg"
import CustomButton from "app/components/Button";
import { BorderBottom } from "@mui/icons-material";
import { useLogo } from "app/contexts/LogoContext";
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
const StyledPrintArea = styled("div")({
  "@media print": {
    visibility: "visible",
  },
});

const View = ({ transactionData }) => {
  const { logo, bankName } = useLogo();

  const handlePrint = () => {
    window.print();
  };
  
  return (
    <>
     <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{margin: '0px'}} className="receipt-title">
        <h3 style={{margin: '10px'}}>{"Transactions Receipt"}</h3>
        </div>
       <div style={{margin: '0px'}}>
        <img src={Logo} alt="zenith logo" style={{width: '30px'}}/>
       <p style={{margin: '0px'}}>Zenith Bank</p>
       </div>
       <div style={{margin: '0px'}}>
       <p style={{margin: '0px'}}>{transactionData?.merchantname}</p>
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
          <span>{transactionData?.transaction_time.slice(11,16)}</span>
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
         <div style={{fontSize: '25px'}}>
          <h4>AMOUNT</h4>
          <span><b>{transactionData?.amount}</b></span>
        </div>
        <div style={{fontSize: '30px', display: 'flex', justifyContent: 'center'}}>
          <h4>{transactionData?.transactionstatus}</h4>
        </div>

       <div>
          <h4>RESPONSE CODE</h4>
          <span>
            {
              <CustomButton
                height={"22px"}
                text={transactionData?.transactionstatus === "PENDING" 
                  ? "91" 
                  : transactionData?.response_code}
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

        
        
      </StyledViewBody>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          <p style={{margin: '5px'}}>Powered By CyberPay</p>
          <p style={{margin: '5px'}}>possupport@cyberpay.net.ng</p>
          <p style={{margin: '5px'}}>Thank You For Choosing Us.</p>
          <p>CyberPay</p>
        </div>
        <div className="no-print" style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <CustomButton text="Print Receipt" onClick={handlePrint} />
      </div>
    </>
  );
};

export default View;
