import { styled } from "@mui/material";

export default function Logo() {
  return (
    <StyledLogo>
      <img src="/assets/images/illustrations/cyberpay.svg" alt="" />
    </StyledLogo>
  );
}

const StyledLogo = styled("div")(() => ({
  height: "70px",

  img: {
    width: "110px",
    height: "50px",
  },
}));
