import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import {
  GETINSTANTSETTLEMENTMERCHANT,
  GETLOGOBYMERCHANTID,
  MERCHANTSACTIVATE,
  UPLOADISMERCHANTTERMINAL,
} from "app/auth/Constants";
import CustomButton from "app/components/Button";
import { BorderBottom } from "@mui/icons-material";
import {
  showToastError,
  showToastInfo,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import { useState, useEffect } from "react";
import {
  errorResolver,
  resolveListOfRespones,
  seperateDateTime,
} from "app/utils/utils";
import apiCall from "app/utils/apiCall";
import CustomCircularProgress from "app/components/CircularProgress";
import { TerminalUploadDialog } from "./uploadTerminals";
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

const StyledFooter = styled("div")({
  display: "flex",
  justifyContent: "end",
});

const View = ({ merchantData, getMerchants, onClose }) => {
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");
  const [isUplodTerminalDialogOpen, setIsUplodTerminalDialogOpen] = useState(
    false
  );
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);

  const [loadingMerchantIds, setLoadingMerchantIds] = useState([]);
  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);

  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);

  const handlePrint = () => {
    window.print();
  };
  const handleAllFilter = async () => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(
        `${GETLOGOBYMERCHANTID}${merchantData?.terminal_id}`,
        {}
      );

      setLogo(response.data.data.download);
      setBankName(response.data.data.bankname);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    }
  };

  const handleFileChange = (event) => {
    setUploadFile(event.target.files[0]);
  };

  const ActivateMerchant = async (merchantId, action, email, username) => {
    const instance = apiCall({ useFormData: false });
    setLoadingMerchantIds((prev) => [...prev, merchantId]);

    try {
      const response = await instance.post(MERCHANTSACTIVATE, {
        id: merchantId,
        active: action,
        email,
        username,
      });

      if (response.status === 200 || response.status === 201) {
        if (action) {
          // This means you are activating the merchant
          showToastSuccess("Merchant Activated successfully");
        } else {
          // This means you are blocking the merchant
          showToastSuccess("Merchant blocked successfully");
        }

        onClose();
        // refresh the merchant list
        getMerchants();
      }
    } catch (e) {
      // const errorMessage =
      // e?.response?.data?.message || "Failed to change merchant status";
      showToastError(errorResolver(e));
    } finally {
      setLoadingMerchantIds((prev) => prev.filter((id) => id !== merchantId));
    }
  };

  const getInstantSettlementDetails = async (merchantId) => {
    try {
      const instance = apiCall({ useFormData: false });
      setLoadingInstantSettlementMerchantDetails(true);
      const response = await instance.get(
        GETINSTANTSETTLEMENTMERCHANT + merchantId
      );

      setInstantSettlementMerchantDetails(response?.data?.details);
    } catch (e) {}

    setLoadingInstantSettlementMerchantDetails(false);
  };

  const handleOpenUploadTerminalDialog = () => {
    setIsUplodTerminalDialogOpen(true);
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

  useEffect(() => {
    if (merchantData?.terminal_id) {
      handleAllFilter();
    }

    if (merchantData?.instant_settlement) {
      getInstantSettlementDetails(merchantData?.id);
    }
  }, [merchantData]);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Merchant</h3>
      </StyledModalHeader>
      {loadingInstantSettlementMerchantDetails ? (
        <CustomCircularProgress size={50} />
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
              <h4>MERCHANT ID NUMBER</h4>
              <span>{merchantData?.merchantid || "N/A"}</span>
            </div>
            {merchantData?.instant_settlement && (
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
                <div>
                  <h4>BALANCE</h4>
                  <span>
                    {instantSettlementMerchantDetails?.balance ?? "N/A"}
                  </span>
                </div>
              </>
            )}
            <div>
              <h4>BUSINESS ADDRESS</h4>
              <span>{merchantData?.businessaddress || "N/A"}</span>
            </div>

            <div>
              <h4>PHONE NUMBER</h4>
              <span>{merchantData?.phonenumber || "N/A"}</span>
            </div>
            <div>
              <h4>DATE OF BIRTH</h4>
              <span>{seperateDateTime(merchantData?.dob || "N/A")}</span>
            </div>

            <div>
              <h4>ADDRESS</h4>
              <span>{merchantData?.address || "N/A"}</span>
            </div>
            <div>
              <h4>LGA</h4>
              <span>{merchantData?.lga || "N/A"}</span>
            </div>
            <div>
              <h4>STATE</h4>
              <span>{merchantData?.state || "N/A"}</span>
            </div>
            <div>
              <h4>CITY</h4>
              <span>{merchantData?.city || "N/A"}</span>
            </div>
          </StyledViewBody>
          <StyledFooter>
            <IconButton
              onClick={() =>
                ActivateMerchant(
                  merchantData.id,
                  !merchantData.active, // Negate the current status for toggling
                  merchantData.email,
                  merchantData.username
                )
              }
              disabled={loadingMerchantIds.includes(merchantData.id)}
            >
              {loadingMerchantIds.includes(merchantData.id) ? (
                <CircularProgress size={24} />
              ) : merchantData.active ? (
                <CustomButton color="error" text="Block" />
              ) : (
                <CustomButton color="primary" text="UnBlock" />
              )}
            </IconButton>

            {merchantData?.instant_settlement && (
              <IconButton onClick={() => handleOpenUploadTerminalDialog()}>
                <CustomButton
                  variant="outlined"
                  color="primary"
                  text="Upload Settlement TIDs"
                />
              </IconButton>
            )}
          </StyledFooter>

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
      )}
    </>
  );
};

export default View;
