import CustomFormInput from "app/components/CustomInput";
import { useFormik, Field, FormikProvider } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import CustomButton from "app/components/Button";
import { useSnackbar } from "notistack";
import { anchorOrigin } from "app/utils/utils";
import CustomModal from "app/components/CustomModal";
import CustomSelectInput from "app/components/CustomSelectInput";
import { MenuItem } from "@mui/material";

const SimpleForm = () => {
  const { enqueueSnackbar } = useSnackbar();

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Institution name is required"),
    fname: Yup.string().required("fname name is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      fname: '',
    },
    onSubmit: (values) => {},
    validationSchema,
  });
  const names = [
    "Oliver Hansen",
    "Van Henry",
    "April Tucker",
    "Ralph Hubbard",
    "Omar Alexander",
    "Carlos Abbott",
    "Miriam Wagner",
    "Bradley Wilkerson",
    "Virginia Andrews",
    "Kelly Snyder",
  ];

  const testOptions = names.map((name) => (
    <MenuItem
      key={name}
      value={name}
    >
      {name}
    </MenuItem>
  ));

  return (
    <div>
      <CustomButton
        text={"there "}
        onClick={() =>
          enqueueSnackbar(
            "COme here shfsaf sfhsf   fhjshfj fhjshf hsjhf hs hfjhs hhhhfh hhhh hhhhh hhhhh hhhhhhh  hhhhh hhhhhh",
            { variant: "success", anchorOrigin: anchorOrigin }
          )
        }
      />
      {/* <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
        <Grid container spacing={6}>
          <Grid item lg={6} md={6} sm={12} xs={12} sx={{ mt: 2 }}>
            <TextField
              type="text"
              name="username"
              id="standard-basic"
              value={username || ""}
              onChange={handleChange}
              errorMessages={["this field is required"]}
              label="Username (Min length 4, Max length 9)"
              validators={["required", "minStringLength: 4", "maxStringLength: 9"]}
            />

            <TextField
              type="text"
              name="firstName"
              label="First Name"
              onChange={handleChange}
              value={firstName || ""}
              validators={["required"]}
              errorMessages={["this field is required"]}
            />

            <TextField
              type="email"
              name="email"
              label="Email"
              value={email || ""}
              onChange={handleChange}
              validators={["required", "isEmail"]}
              errorMessages={["this field is required", "email is not valid"]}
            />

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                value={date}
                onChange={handleDateChange}
                renderInput={(props) => (
                  <TextField
                    {...props}
                    label="Date picker"
                    id="mui-pickers-date"
                    sx={{ mb: 2, width: "100%" }}
                  />
                )}
              />
            </LocalizationProvider>

            <TextField
              sx={{ mb: 4 }}
              type="number"
              name="creditCard"
              label="Credit Card"
              onChange={handleChange}
              value={creditCard || ""}
              errorMessages={["this field is required"]}
              validators={["required", "minStringLength:16", "maxStringLength: 16"]}
            />
          </Grid>

          <Grid item lg={6} md={6} sm={12} xs={12} sx={{ mt: 2 }}>
            <TextField
              type="text"
              name="mobile"
              value={mobile || ""}
              label="Mobile Nubmer"
              onChange={handleChange}
              validators={["required"]}
              errorMessages={["this field is required"]}
            />
            <TextField
              name="password"
              type="password"
              label="Password"
              value={password || ""}
              onChange={handleChange}
              validators={["required"]}
              errorMessages={["this field is required"]}
            />
            <TextField
              type="password"
              name="confirmPassword"
              onChange={handleChange}
              label="Confirm Password"
              value={confirmPassword || ""}
              validators={["required", "isPasswordMatch"]}
              errorMessages={["this field is required", "password didn't match"]}
            />
            <RadioGroup
              row
              name="gender"
              sx={{ mb: 2 }}
              value={gender || ""}
              onChange={handleChange}>
              <FormControlLabel
                value="Male"
                label="Male"
                labelPlacement="end"
                control={<Radio color="secondary" />}
              />

              <FormControlLabel
                value="Female"
                label="Female"
                labelPlacement="end"
                control={<Radio color="secondary" />}
              />

              <FormControlLabel
                value="Others"
                label="Others"
                labelPlacement="end"
                control={<Radio color="secondary" />}
              />
            </RadioGroup>

            <FormControlLabel
              control={<Checkbox />}
              label="I have read and agree to the terms of service."
            />
          </Grid>
        </Grid>

        <Button color="primary" variant="contained" type="submit">
          <Icon>send</Icon>
          <Span sx={{ pl: 1, textTransform: "capitalize" }}>Submit</Span>
        </Button>
      </ValidatorForm> */}

      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit}>
          <Field
            name="name"
            type="text"
            as={CustomFormInput}
            label="Name of Institution"
          />
          <Field
            name="fname"
            type="text"
            as={CustomSelectInput}
            label="Name of Institution"
            options={testOptions}
          />
        </form>
      </FormikProvider>

      <CustomModal isModalOpen={false} children={<div>jsdjsgfjsgf</div>} />
    </div>
  );
};

export default SimpleForm;
