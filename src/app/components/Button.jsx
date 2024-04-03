const { styled, Button } = require("@mui/material");

const StyledButton = styled(Button)(({ theme }) => ({
}));

export default function CustomButton({text, color, textColor, height, minWidth, onClick}) {
  return (
    <>
      <StyledButton onClick={onClick} sx={{ whiteSpace: 'nowrap', color: textColor ? textColor : '', height, minWidth}} variant="contained" color={color}>
        {text}
      </StyledButton>
    </>
  );
}
