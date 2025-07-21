import { CircularProgress } from "@mui/material";

const CustomCircularProgress = ({ size = 40,  }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <CircularProgress size={size} />
    </div>
  );
};

export default CustomCircularProgress;
