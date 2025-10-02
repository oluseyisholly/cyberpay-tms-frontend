import React from "react";
import { StyledModalHeader, StyledViewBody } from "app/views/styles";
import { IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import {
  GETINSTANTSETTLEMENTMERCHANT,
  UPLOADISMERCHANTTERMINAL,
} from "app/auth/Constants";
import CustomButton from "app/components/Button";
import {
  showToastError,
  showToastInfo,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useState, useEffect } from "react";
import {
  errorResolver,
  formartFromkoboToNaira,
  resolveListOfRespones,
  useCustomNavigate,
} from "app/utils/utils";
import apiCall from "app/utils/apiCall";
import CustomCircularProgress from "app/components/CircularProgress";
import { TerminalUploadDialog } from "./uploadTerminals";

const StyledFooter = styled("div")({
  display: "flex",
  flexDirection: "column",
  flexWrap: "wrap",
  gap: "10px",

  // "& > div": {},
});

const View = ({ merchantData, onClose }) => {
  const [isUplodTerminalDialogOpen, setIsUplodTerminalDialogOpen] = useState(
    false
  );
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);

  const navigate = useCustomNavigate();
  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);

  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);

  const getInstantSettlementDetails = async (merchantId) => {
    try {
      const instance = apiCall({ useFormData: false });
      setLoadingInstantSettlementMerchantDetails(true);
      const response = await instance.get(
        GETINSTANTSETTLEMENTMERCHANT + merchantId
      );

      setInstantSettlementMerchantDetails(response?.data?.details);
    } catch (e) {
      console.log(e);
    }

    setLoadingInstantSettlementMerchantDetails(false);
  };

  const handleUploadTerminal = async () => {
    setUploadLoading(true);

    try {
      if (!uploadFile) {
        showToastError("Please select a file to upload");
        return;
      }

      const formData = new FormData();
      formData.append("file", uploadFile);
      formData.append("merchantId", merchantData.merchantid);
      const instance = apiCall({ useFormData: true }); //
      const response = await instance.post(UPLOADISMERCHANTTERMINAL, formData); //

      response?.data?.description
        ? showToastInfo(resolveListOfRespones(response?.data?.description))
        : showToastSuccess("File uploaded successfully");
      setIsUplodTerminalDialogOpen(false);
    } catch (e) {
      showToastError(errorResolver(e));
    } finally {
      setUploadLoading(false);
    }
  };

  const handleOpenUploadTerminalDialog = () => {
    setIsUplodTerminalDialogOpen(true);
  };

  useEffect(() => {
    if (merchantData?.instant_settlement) {
      getInstantSettlementDetails(merchantData?.id);
    }
  }, [merchantData]);

  const handleMechantNavigate = () => {
    if (!instantSettlementMerchantDetails?.walletId) {
      return showToastError("Error Routing To View Details");
    }
    navigate(
      "/instant-settlement/merchants/wallet-history/" +
        instantSettlementMerchantDetails?.walletId
    );
  };

  const handleMechantTerminalnav = () => {
    console.log(instantSettlementMerchantDetails);
    if (!instantSettlementMerchantDetails?.walletId) {
      return showToastError("Error Routing To View Terminals");
    }
    navigate(
      "/instant-settlement/merchant/terminals/" +
        merchantData?.merchantid
    );
  };

  const handleFileChange = (event) => {
    setUploadFile(event.target.files[0]);
  };

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Merchant</h3>
      </StyledModalHeader>
      {loadingInstantSettlementMerchantDetails ? (
        <CustomCircularProgress size={50} paddingBlock={"20px"} />
      ) : (
        <>
          <StyledViewBody>
            <div>
              <h4>FULL NAME</h4>
              <span>{merchantData?.fullname}</span>
            </div>

            <div>
              <h4>USERNAME</h4>
              <span>{merchantData?.username}</span>
            </div>

            <div>
              <h4>EMAIL ADDRESS</h4>
              <span>{merchantData?.email}</span>
            </div>
            <div>
              <h4>BUSINESS NAME</h4>
              <span>{merchantData?.businessname || "N/A"}</span>
            </div>
            <div>
              <h4>ACCOUNT NAME</h4>
              <span>{merchantData?.bankaccountname || "N/A"}</span>
            </div>
            <div>
              <h4>ACCOUNT NUMBER</h4>
              <span>{merchantData?.bankaccountnumber || "N/A"}</span>
            </div>
            <div>
              <h4>MERCHANT ID NUMBER</h4>
              <span>{merchantData?.merchantid || "N/A"}</span>
            </div>
            <>
              <div>
                <h4>WALLET ID</h4>
                <span>
                  {instantSettlementMerchantDetails?.walletId || "N/A"}
                </span>
              </div>
              <div>
                <h4>WALLET STATUS</h4>
                <span>
                  {instantSettlementMerchantDetails?.walletStatus || "N/A"}
                </span>
              </div>
              <div>
                <h4>BUSINESS CODE</h4>
                <span>
                  {instantSettlementMerchantDetails?.businessCode || "N/A"}
                </span>
              </div>
              <div className="balance">
                <h4>BALANCE</h4>
                <span>
                  {formartFromkoboToNaira(
                    instantSettlementMerchantDetails?.balance
                  ) ?? "N/A"}
                </span>
              </div>
            </>
          </StyledViewBody>
          <StyledFooter>
            <div>
              <CustomButton
                onClick={() => handleOpenUploadTerminalDialog()}
                color="primary"
                text="Upload Settlement TIDs"
                width={"100%"}
              />
            </div>
            <div style={{display:'flex', gap: '5px'}}>
              <CustomButton
                onClick={() => handleMechantTerminalnav()}
                variant="outlined"
                color="primary"
                text="View Terminals"
                width={"100%"}
              />
              <CustomButton
                variant="outlined"
                onClick={() => handleMechantNavigate()}
                color="primary"
                text="view wallet history"
                width={"100%"}
              />
            </div>
          </StyledFooter>
        </>
      )}

      <TerminalUploadDialog
        merchantId={merchantData.merchantid}
        handleCloseUploadDialog={() => {
          setIsUplodTerminalDialogOpen(false);
        }}
        uploadLoading={uploadLoading}
        handleFileChange={handleFileChange}
        open={isUplodTerminalDialogOpen}
        title={"Upload Terminal Ids"}
        handleUploadTerminal={handleUploadTerminal}
      />
    </>
  );
};

export default View;
