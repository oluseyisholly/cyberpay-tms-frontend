import { MenuItem } from "@mui/material";
import { showToastError } from "app/components/Toast/ToastNotification";
import { differenceInSeconds, format } from "date-fns";
import { useSnackbar } from "notistack";
import { useNavigate } from "react-router-dom";

export const convertHexToRGB = (hex) => {
  // check if it's a rgba
  if (hex.match("rgba")) {
    let triplet = hex.slice(5).split(",").slice(0, -1).join(",");
    return triplet;
  }

  let c;
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    c = hex.substring(1).split("");
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    c = "0x" + c.join("");

    return [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(",");
  }
};

function currentYPosition(elm) {
  if (!window && !elm) return;

  if (elm) return elm.scrollTop;
  // Firefox, Chrome, Opera, Safari
  if (window.pageYOffset) return window.pageYOffset;
  // Internet Explorer 6 - standards mode
  if (document.documentElement && document.documentElement.scrollTop)
    return document.documentElement.scrollTop;
  // Internet Explorer 6, 7 and 8
  if (document.body.scrollTop) return document.body.scrollTop;
  return 0;
}

function elmYPosition(elm) {
  var y = elm.offsetTop;
  var node = elm;
  while (node.offsetParent && node.offsetParent !== document.body) {
    node = node.offsetParent;
    y += node.offsetTop;
  }
  return y;
}

export function scrollTo(scrollableElement, elmID) {
  var elm = document.getElementById(elmID);

  if (!elmID || !elm) {
    return;
  }

  var startY = currentYPosition(scrollableElement);
  var stopY = elmYPosition(elm);

  var distance = stopY > startY ? stopY - startY : startY - stopY;
  if (distance < 100) {
    scrollTo(0, stopY);
    return;
  }
  var speed = Math.round(distance / 50);
  if (speed >= 20) speed = 20;
  var step = Math.round(distance / 25);
  var leapY = stopY > startY ? startY + step : startY - step;
  var timer = 0;
  if (stopY > startY) {
    for (var i = startY; i < stopY; i += step) {
      setTimeout(
        (function (leapY) {
          return () => {
            scrollableElement.scrollTo(0, leapY);
          };
        })(leapY),
        timer * speed
      );
      leapY += step;
      if (leapY > stopY) leapY = stopY;
      timer++;
    }
    return;
  }
  for (let i = startY; i > stopY; i -= step) {
    setTimeout(
      (function (leapY) {
        return () => {
          scrollableElement.scrollTo(0, leapY);
        };
      })(leapY),
      timer * speed
    );
    leapY -= step;
    if (leapY < stopY) leapY = stopY;
    timer++;
  }
  return false;
}

export function getTimeDifference(date) {
  let difference = differenceInSeconds(new Date(), date);

  if (difference < 60) return `${Math.floor(difference)} sec`;
  else if (difference < 3600) return `${Math.floor(difference / 60)} min`;
  else if (difference < 86400) return `${Math.floor(difference / 3660)} h`;
  else if (difference < 86400 * 30)
    return `${Math.floor(difference / 86400)} d`;
  else if (difference < 86400 * 30 * 12)
    return `${Math.floor(difference / 86400 / 30)} mon`;
  else return `${(difference / 86400 / 30 / 12).toFixed(1)} y`;
}

export const anchorOrigin = {
  vertical: "top",
  horizontal: "right",
};

export function extractErrorValues(errors) {
  try {
    let extractedValues = "";

    errors.forEach((error, index) => {
      extractedValues = extractedValues + `${index ? "; " : ""} ${error}`;
    });

    return extractedValues;
  } catch (error) {
    console.error("Error extracting values:", error);
    return "";
  }
}

export const mapOptions = (data, labelField, valueField = null) =>
  data.map((option) => (
    <MenuItem key={option.id} value={String(option[valueField || labelField])}>
      {option[labelField]}
    </MenuItem>
  ));

export function resolveListOfRespones(response) {
  return (
    <>
      {response.split(",").map((line, idx) => (
        <div key={idx}>{line}</div>
      ))}
    </>
  );
}

export function errorResolver(error, errorMessage = "operation failed") {
  if (
    error?.response?.data?.statusCode == 400 &&
    error?.response?.data?.validationErrors
  )
    return (
      extractErrorValues(error?.response?.data?.validationErrors) ||
      error?.response?.data?.validationErrors
    );

  if (error?.response?.data?.message) return error?.response?.data?.message;

  return errorMessage;
}

export function seperateDateTime(isoString, mode = "date") {
  try {
    if (!isoString) return "";
    const dateObj = new Date(isoString);
    return mode !== "date"
      ? dateObj.toTimeString().split(" ")[0]
      : dateObj.toISOString().split("T")[0];
  } catch (error) {
    return "N/A";
  }
}

export function round(number) {
  if (number < 1000) return `${number}`;

  if (number < 1000000) return `${Math.round(number / 1000)}K`;

  if (number < 1000000000) return `${Math.round(number / 1000000)}M`;

  if (number < 1000000000000) return `${Math.round(number / 1000000000)}T`;

  return number;
}

export const downloadFile = async (url, filename) => {
  try {
    const response = await fetch(url, { method: "GET" });

    if (!response.ok) {
      throw new Error("Network response was not ok.");
    }

    const blob = await response.blob();
    const link = document.createElement("a");
    const objectURL = URL.createObjectURL(blob);

    link.href = objectURL;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(objectURL);
  } catch (error) {
    console.error("File download error:", error);
    showToastError("Failed to download file");
  }
};

export function formatDateTime(date) {
  try {
    return format(new Date(date), "yyyy-MM-dd hh:mm:ss a");
  } catch (error) {
    console.log(error);
    return "N/A";
  }
}

export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

export const useCustomNavigate = () => {
  const navigate = useNavigate();
  return (path, state) => {
    if (state) {
      navigate(path, { state });
    } else {
      navigate(path);
    }
  };
};

export const formartToNaira = (amount) => {
  try {
    let data = new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount);

    if (data === "₦NaN") {
      data = "N/A";
    }
    return data;
  } catch (error) {
    console.error("Error formatting amount:", error);
    return "N/A";
  }
};

export const formartFromkoboToNaira = (amount) => {
  try {
    return formartToNaira(amount / 100);
  } catch (error) {
    return "N/A";
  }
};

export const formartfromNaira = (amount) => {
  try {
    const result = Number(amount.replace(/₦|,/g, ""));
    return result;
  } catch (error) {
    console.error("Error formatting amount:", error);
    return "N/A";
  }
};

export const highlightText = (text, searchTerm) => {
  const safeText = text || "";
  if (!searchTerm.trim()) return safeText;

  const parts = safeText.split(new RegExp(`(${searchTerm})`, "gi"));
  return parts.map((part, index) =>
    part.toLowerCase() === searchTerm.toLowerCase() ? (
      <span key={index} style={{ backgroundColor: "yellow" }}>
        {part}
      </span>
    ) : (
      part
    )
  );
};

export const debounceTimer = 1000;
export const refreshTimer = 100000;
