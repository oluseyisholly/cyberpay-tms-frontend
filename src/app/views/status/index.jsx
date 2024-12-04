const { styled } = require("@mui/material");
const { verifyData } = require("app/utils/constant");

const VerificationStatus = ({ value }) => {
  const StyledSpan = styled("span")(() => ({}));

  const color = {
    [verifyData.approved]: "green",
    [verifyData.rejected]: "red",
    [verifyData.pending]: "#c1c124",
  };

  return <StyledSpan sx={{ color: color[value] }}>{value}</StyledSpan>;
};

export default VerificationStatus;
