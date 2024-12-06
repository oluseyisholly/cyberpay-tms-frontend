import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import {
  CREATETERMINALACCEPT,
  CREATETERMINALREJECT,
  DELETETERMINALACCEPT,
  DELETETERMINALREJECT,
  EDITTERMINALACCEPT,
  EDITTERMINALREJECT,
  GETLOGOBYMERCHANTID,
  MERCHANTSACTIVATE,
  TERMINALBLOCK,
  TERMINALBLOCKACCEPT,
  TERMINALBLOCKREJECT,
  TERMINALUNBLOCK,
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
import { errorResolver, seperateDateTime } from "app/utils/utils";
import apiCall from "app/utils/apiCall";
import { verifyData } from "app/utils/constant";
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

const View = ({
  terminalData,
  getTerminals,
  onClose,
  profile,
  type = "index",
}) => {
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");
  const [loadingRequest, setLoadingRequest] = useState(false);
  const [loadingRequest1, setLoadingRequest1] = useState(false);

  const urlData = {
    index: {
      accept: CREATETERMINALACCEPT,
      reject: CREATETERMINALREJECT,
      method: "post",
    },
    block: {
      accept: TERMINALBLOCKACCEPT,
      reject: TERMINALBLOCKREJECT,
      method: "post",
    },
    edit: {
      accept: EDITTERMINALACCEPT,
      reject: EDITTERMINALREJECT,
      method: "patch",
    },
    delete: {
      accept: DELETETERMINALACCEPT,
      reject: DELETETERMINALREJECT,
      method: "delete",
    },
  };

  console.log(terminalData);
  const handleAllFilter = async (id) => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(`${GETLOGOBYMERCHANTID}${id}`, {});

      setLogo(response.data.data.download);
      setBankName(response.data.data.bankname);
    } catch (e) {
      console.error("API call error:", e); // Log the complete error

      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    }
  };

  const handleConfirmAccept = async (id) => {
    setLoadingRequest(true);

    const instance = apiCall({ useFormData: false });
    try {
      switch (urlData[type].method) {
        case "post":
          await instance.post(`${urlData[type].accept}/${id}`);
          break;
        case "patch":
          await instance.patch(`${urlData[type].accept}${id}`);
          break;
        case "delete":
          console.log("delete");
          await instance.delete(`${urlData[type].accept}/${id}`);
          break;
      }
      showToastSuccess("Successful");
      onClose();
      getTerminals();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to make changes to Terminal";
      showToastError(errorMessage);
    } finally {
      setLoadingRequest(false);
    }
  };

  const handleConfirmReject = async (id) => {
    setLoadingRequest1(true);
    const instance = apiCall({ useFormData: false });
    try {
      switch (urlData[type].method) {
        case "post":
          await instance.post(`${urlData[type].reject}/${id}`);
          break;
        case "patch":
          await instance.patch(`${urlData[type].reject}${id}`);
          break;
        case "delete":
          console.log("delete");
          await instance.delete(`${urlData[type].reject}/${id}`);
          break;
      }
      showToastSuccess("Successful");
      onClose();
      getTerminals();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to make changes to Terminal";
      showToastError(errorMessage);
    } finally {
      setLoadingRequest1(false);
    }
  };

  // const profileName = profile.find((item) => item.id == terminalData.profileid)
  //   ?.name;

  // console.log(profileName);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Terminals</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>TERMINAL ID</h4>
          <span>{terminalData?.tid}</span>
        </div>
        <div>
          <h4>MERCHANT ID</h4>
          <span>{terminalData?.mid}</span>
        </div>

        <div>
          <h4>PROFILE</h4>
          <span>{terminalData?.profilename}</span>
        </div>

        <div>
          <h4>ADMIN PIN</h4>
          <span>{terminalData?.adminpin}</span>
        </div>

        <div>
          <h4>CHANGE MERCHANT PIN</h4>
          <span>{terminalData?.changepin}</span>
        </div>
        <div>
          <h4>MERCHANT PIN</h4>
          <span>{terminalData?.merchantpin}</span>
        </div>

        <div>
          <h4>MERCHANT ADDRESS</h4>
          <span>{terminalData?.merchantaddress}</span>
        </div>
        <div>
          <h4>BLOCK TERMINAL</h4>
          <span>{terminalData?.blocked}</span>
        </div>
        <div>
          <h4>BLOCK PIN</h4>
          <span>{terminalData?.blockedpin}</span>
        </div>
        <div>
          <h4>SERIAL NUMBER</h4>
          <span>{terminalData?.serialnumber}</span>
        </div>
        <div>
          <h4>SIM SERIAL</h4>
          <span>{terminalData?.simserial}</span>
        </div>

        <div>
          <h4>APPPLICATION VERSION</h4>
          <span>{terminalData?.initapplicationversion}</span>
        </div>

        <div>
          <h4>TERMINAL MODEL</h4>
          <span>{terminalData?.terminalmodel}</span>
        </div>

        <div>
          <h4>TERMINAL MANUFACTURER</h4>
          <span>{terminalData?.terminalmanufacturer}</span>
        </div>

        <div>
          <h4>OWNER USERNAME</h4>
          <span>{terminalData?.ownerusername}</span>
        </div>
      </StyledViewBody>
      <StyledFooter>
        {loadingRequest ? (
          <CircularProgress size={24} />
        ) : (
          <IconButton>
            <CustomButton
              onClick={() => handleConfirmAccept(terminalData.id)}
              color="success"
              text="Accept"
            />
          </IconButton>
        )}

        {loadingRequest1 ? (
          <CircularProgress size={24} />
        ) : (
          <IconButton>
            <CustomButton
              onClick={() => handleConfirmReject(terminalData.id)}
              color="error"
              text="Reject"
            />
          </IconButton>
        )}
      </StyledFooter>
    </>
  );
};

export default View;
