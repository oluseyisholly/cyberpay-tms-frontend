import { MenuItem, styled } from "@mui/material";
import { Field, FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import React, { useState, useEffect } from "react";
import ImageIcon from "@mui/icons-material/Image";
import CustomFormInput from "app/components/CustomInput";
import { StyledModalHeader } from "app/views/styles";
import CustomSelectInput from "app/components/CustomSelectInput";
import apiCall from "app/utils/apiCall";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import {
  CREATEPROFILE,
  EDITPROFILE,
  GETBANK,
  GETCOMMS,
  GETCURRENCY,
  GETRECEIPT,
  GETCALLHOME,
  GETLOGO,
  GETKEYS,
  GETHOST,
} from "app/auth/Constants";
import { LoadingButton } from "@mui/lab";
import { useProfile } from "app/contexts/ProfileContext";
import { errorResolver, mapOptions } from "app/utils/utils";

const StyledFormBody = styled("div")(() => ({
  display: "grid",
  gap: "10px",
  columnGap: "30px",
  gridTemplateColumns: "repeat(2, 1fr)",
  marginBlock: "30px",
}));

const StyledButtonWrapper = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  marginBlock: "30px",
}));

const validationSchema = Yup.object().shape({
  name: Yup.string().required(" required"),
  commsid: Yup.string().required(" required"),
  callhomeid: Yup.string().required("required"),
  receiptid: Yup.string().required("required"),
  hostid: Yup.string().required("required"),
  switchkeyid: Yup.string().required("required"),
  currencyid: Yup.string().required("required"),
  bankid: Yup.string().required("required"),
  // transactiontypesarray: Yup.string().required("required"),
  // hostarray: Yup.string().required("required"),
  // remarks: Yup.string().required("required"),
  host2id: Yup.string().required("required"),
  fswitchkeyid: Yup.string().required("required"),
  rlogoid: Yup.string().required("required"),
  blogoid: Yup.string().required("required"),
  vas: Yup.string().required("required"),
  tmspay: Yup.string().required("required"),
  cardschemekeytypes: Yup.string().required("required"),
});

const AddProfile = ({
  editable = false,
  ProfileData,
  onClose,
  handleTableRefresh,
}) => {
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState([]);
  const [bank, setBank] = useState([]);
  const [comms, setComms] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [logos, setLogos] = useState([]);
  const [CallHome, setCallHome] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [hostKeys, setHostKeys] = useState([]);

  const formatArray = (array) =>
    array.map((item, index) => ({ id: index, name: item }));

  // Existing options arrays formatted as objects
  const transactionTypesArray = formatArray(["N/A"]);
  const hostArray = formatArray(["N/A"]);
  const vasArray = formatArray(["N/A"]);
  const tmspayArray = formatArray(["N/A"]);
  const cardSchemeKeyTypes = formatArray(["live", "test"]);

  const GetCurrency = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCURRENCY);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setCurrency(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetComms = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCOMMS);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setComms(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setBank(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetReceipts = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETRECEIPT);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setReceipts(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const GetCallHome = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCALLHOME);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setCallHome(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetHosts = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETHOST);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setHosts(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetHostKeys = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETKEYS);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setHostKeys(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetLogo = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETLOGO);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setLogos(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    GetCurrency();
    GetComms();
    GetBanks();
    GetReceipts();
    GetCallHome();
    GetLogo();
    GetHosts();
    GetHostKeys();
  }, []);
  // const mapOptions = (data, labelField) =>
  //   data.map((option) => (
  //     <MenuItem key={option.id} value={option[labelField]}>
  //       {option[labelField]}
  //     </MenuItem>
  //   ));
  const currencyOptions = mapOptions(currency, "abbreviation", "id");
  const BankOptions = mapOptions(bank, "name", "id");
  const CommsOptions = mapOptions(comms, "name", "id");
  const CallHomeOptions = mapOptions(CallHome, "name", "id");
  const ReceiptOptions = mapOptions(receipts, "name", "id");
  const LogoOptions = mapOptions(logos, "bankname", "id");
  const BLogoOptions = mapOptions(logos, "bankname", "id");
  const HostsOptions = mapOptions(hosts, "name", "id");
  const Hosts2Options = mapOptions(hosts, "name", "id");
  const HostKeysOptions = mapOptions(hostKeys, "name", "id");
  const transactionArrayOptions = mapOptions(
    transactionTypesArray,
    "name",
    "id"
  );
  const hostArrayOptions = mapOptions(hostArray, "name", "id");
  const vasArrayOptions = mapOptions(vasArray, "name", "id");
  const tmspayArrayOptions = mapOptions(tmspayArray, "name", "id");
  const cardSchemeKeyOptions = mapOptions(cardSchemeKeyTypes, "name", "id");

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      const instance = apiCall({ useFormData: false });

      let response;
      if (editable) {
        response = await instance.patch(
          `${EDITPROFILE}${ProfileData.id}`,
          values
        ); //
        showToastSuccess(
          response.data.message || "Profile updated successfully"
        );
        onClose();
        handleTableRefresh();
      } else {
        response = await instance.post(CREATEPROFILE, values);
        showToastSuccess(
          response.data.message || "Profile created successfully"
        );
        onClose();
        handleTableRefresh();
      }
    } catch (error) {
      showToastError(errorResolver(error));
    } finally {
      setLoading(false); // Reset loading state
      setSubmitting(false); // Reset form submitting state
    }
  };
  const formik = useFormik({
    initialValues: {
      name: "",
      commsid: "",
      callhomeid: "",
      receiptid: "",
      hostid: "",
      switchkeyid: "",
      currencyid: "",
      bankid: "",
      transactiontypesarray: "",
      hostarray: "",
      remarks: "",
      host2id: "",
      fswitchkeyid: "",
      rlogoid: "",
      blogoid: "",
      vas: "",
      tmspay: "",
      cardschemekeytypes: "",
    },
    onSubmit: handleSubmit,
    validationSchema,
  });
  useEffect(() => {
    if (editable && ProfileData) {
      formik.setValues({
        name: ProfileData.name,
        commsid: ProfileData.commsid,
        callhomeid: ProfileData.callhomeid,
        receiptid: ProfileData.receiptid,
        hostid: ProfileData.hostid,
        switchkeyid: ProfileData.switchkeyid,
        currencyid: ProfileData.currencyid,
        bankid: ProfileData.bankid,
        transactiontypesarray: ProfileData.transactiontypesarray,
        hostarray: ProfileData.hostarray,
        remarks: ProfileData.remarks,
        host2id: ProfileData.host2id,
        fswitchkeyid: ProfileData.fswitchkeyid,
        rlogoid: ProfileData.rlogoid,
        blogoid: ProfileData.blogoid,
        vas: ProfileData.vas,
        tmspay: ProfileData.tmspay,
        cardschemekeytypes: ProfileData.cardschemekeytypes,
      });
    }
  }, [editable, ProfileData]);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>{editable ? "Edit Profile" : "Add Profile"}</h3>
      </StyledModalHeader>

      <FormikProvider value={formik}>
        <StyledFormBody>
          <Field name="name" type="text" as={CustomFormInput} label=" Name" />
          <Field
            name="bankid"
            as={CustomSelectInput}
            options={BankOptions}
            label="Bank"
          />
          <Field
            name="commsid"
            as={CustomSelectInput}
            options={CommsOptions}
            label="Communications"
          />
          <Field
            name="callhomeid"
            as={CustomSelectInput}
            options={CallHomeOptions}
            label="Call Home"
          />
          <Field
            name="receiptid"
            as={CustomSelectInput}
            options={ReceiptOptions}
            label="Receipt"
          />
          <Field
            name="currencyid"
            as={CustomSelectInput}
            options={currencyOptions}
            label="Currency"
          />
          <Field
            name="rlogoid"
            as={CustomSelectInput}
            options={LogoOptions}
            label="Reciept Logo"
          />
          <Field
            name="blogoid"
            as={CustomSelectInput}
            options={BLogoOptions}
            label="Background Logo"
          />
          <Field
            name="hostid"
            as={CustomSelectInput}
            options={HostsOptions}
            label="EMV Host"
          />
          <Field
            name="host2id"
            as={CustomSelectInput}
            options={Hosts2Options}
            label="USSD Host"
          />
          <Field
            name="switchkeyid"
            as={CustomSelectInput}
            options={HostKeysOptions}
            label="EMV HOST Key"
          />
          <Field
            name="fswitchkeyid"
            as={CustomSelectInput}
            options={HostKeysOptions}
            label="USSD Switch Key"
          />
          {/* <Field name="transactiontypesarray" as={CustomSelectInput} options={transactionArrayOptions} label="Transaction Type" /> */}
          {/* <Field name="hostarray" as={CustomSelectInput} options={hostArrayOptions} label="Host Array" /> */}
          <Field
            name="vas"
            as={CustomSelectInput}
            options={vasArrayOptions}
            label="VAS"
          />
          <Field
            name="tmspay"
            as={CustomSelectInput}
            options={tmspayArrayOptions}
            label="TMS PAY"
          />
          <Field
            name="cardschemekeytypes"
            as={CustomSelectInput}
            options={cardSchemeKeyOptions}
            label="Card Type"
          />
          <Field
            name="remarks"
            type="text"
            as={CustomFormInput}
            label="Remarks"
            asterisk={false}
          />
        </StyledFormBody>
        <StyledButtonWrapper>
          <LoadingButton
            type="submit"
            color="primary"
            loading={loading}
            variant="contained"
            sx={{ my: 2 }}
            onClick={formik.handleSubmit}
            disabled={loading} // Disable button when loading
          >
            Submit
          </LoadingButton>
        </StyledButtonWrapper>
      </FormikProvider>
    </>
  );
};

export default AddProfile;
