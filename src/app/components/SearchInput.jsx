import { Icon, styled } from "@mui/material";

const StyledSearchInput = styled("div")({
  position: "relative",
  background: "#ffffff",
  border: "solid 1px  #d9d9d9",
  borderRadius: "6px",
  width: "100%",
  height: "40px",
  display: "flex",
  alignItems: "center",
  paddingInline: "10px",
  "& input": {
    border: "none",
    outline: "none",
    width: "100%",
    color: "rgba(0, 0, 0, 0.88)",
  },
  "& .searchIcon": {
    position: "absolute",
    top: "10px",
    right: "6px",
    cursor: "pointer",
  },
});

export default function CustomSearchInput({
  maxWidth,
  handleOnChange,
  placeholder,
}) {
  return (
    <>
      <StyledSearchInput className="searchwrapper" sx={{ maxWidth: maxWidth }}>
        <input
          placeholder={placeholder || "search"}
          onChange={handleOnChange}
        />
        <Icon className="searchIcon" sx={{ width: "20px" }} fontSize="small">
          search
        </Icon>
      </StyledSearchInput>
    </>
  );
}
