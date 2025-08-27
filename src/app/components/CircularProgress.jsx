import { CircularProgress } from "@mui/material";

const CustomCircularProgress = ({ size = 40, paddingBlock = '0px'}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        paddingBlock
      }}
    >
      <CircularProgress size={size} />
    </div>
  );
};

export default CustomCircularProgress;
