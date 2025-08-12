const { styled, Button, CircularProgress } = require("@mui/material");

const StyledButton = styled(Button)(({ theme }) => ({
  // paddingInline: '40px'
  minWidth: 'unset'
}));

export default function CustomButton({text, color, textColor, height, minWidth, onClick, isLoading = false, variant = 'outlined'}) {
  return (
    <>
      <StyledButton variant={variant} onClick={onClick} sx={{  whiteSpace: 'nowrap', color: textColor ? textColor : '', height, minWidth, textTransform: 'capitalize'}} variant="contained" color={color}>
        {isLoading ? <CircularProgress  sx={{color: 'white'}} size={24} /> :  text}
      </StyledButton>
    </>
  );
}
