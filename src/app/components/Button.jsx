const { styled, Button } = require("@mui/material");

const StyledButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
}));

export default function CustomButton({text, color, textColor, height, minWidth}) {
  return (
    <>
      <StyledButton sx={{ whiteSpace: 'nowrap', color: textColor ? textColor : '', height, minWidth}} variant="contained" color={color}>
        {text}
      </StyledButton>
    </>
  );
}
