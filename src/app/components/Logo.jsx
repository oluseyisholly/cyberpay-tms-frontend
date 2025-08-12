import { styled } from "@mui/material";

export default function Logo() {
  return (
    <StyledLogo>
      <img src="/assets/images/illustrations/cyberpay.svg" alt="" />
    </StyledLogo>
  );
}

const StyledLogo = styled("div")(() => ({
  paddingBlock: '10px',
  img: {
    width: "180px",
    height: "50px",
  },
}));
