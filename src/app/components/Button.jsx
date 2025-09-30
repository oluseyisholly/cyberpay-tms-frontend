const { styled, Button, CircularProgress } = require("@mui/material");

const StyledButton = styled(Button)(({ theme }) => ({
  // paddingInline: '40px'
  minWidth: "unset",
}));

export default function CustomButton({
  text,
  color,
  textColor,
  height,
  width,
  minWidth,
  onClick,
  isLoading = false,
  variant = "contained",
  ...props
}) {
  return (
    <>
      <StyledButton
        {...props}
        variant={variant}
        onClick={onClick}
        sx={{
          whiteSpace: "nowrap",
          color: textColor ? textColor : "",
          height,
          minWidth,
          textTransform: "capitalize",
          width,
        }}
        color={color}
      >
        {isLoading ? (
          <CircularProgress sx={{ color: "white" }} size={24} />
        ) : (
          text
        )}
      </StyledButton>
    </>
  );
}
