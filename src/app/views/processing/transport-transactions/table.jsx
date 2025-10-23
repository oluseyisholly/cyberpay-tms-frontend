import dayjs from "dayjs";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Table,
  styled,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  CircularProgress,
  TablePagination,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import { StyledButtonWrapper, StyledTableSection1 } from "app/views/styles";
import { debounce } from "lodash";
import {
  debounceTimer,
  highlightText,
  formartToNaira,
  seperateDateTime,
} from "app/utils/utils";
import { fetchMockTransportTransactions } from "./mockData";
import { showToastError } from "app/components/Toast/ToastNotification";
import { formatSeats, getStatusColor } from "./utils";

const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  minWidth: "1200px",
  "& thead": {
    "& tr": {
      "& th": {
        paddingLeft: 0,
        paddingInline: "10px",
        paddingRight: 0,
        fontSize: "14px",
        wordBreak: "normal",
      },
    },
  },
  "& tbody": {
    "& tr": {
      "& td": {
        paddingLeft: 0,
        paddingInline: "10px",
        textTransform: "capitalize",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
    },
  },
}));

export default function TransportTransactionsTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [openView, setOpenView] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchMockTransportTransactions();
      setAllTransactions(response);
    } catch (error) {
      showToastError("Failed to load transport transactions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const applyFilters = useCallback(
    (data, term, range) => {
      let result = [...data];

      const [start, end] = range || [];
      if (start && end) {
        const startMs = dayjs(start).startOf("day").valueOf();
        const endMs = dayjs(end).endOf("day").valueOf();

        result = result.filter((transaction) => {
          const createdDate = dayjs(transaction.created_at).valueOf();
          return createdDate >= startMs && createdDate <= endMs;
        });
      }

      if (term?.trim()) {
        const search = term.trim().toLowerCase();
        result = result.filter((transaction) => {
          const searchableValues = [
            transaction.merchantid,
            transaction.terminalid,
            transaction.customer_name,
            transaction.customer_email,
            transaction.customer_phone,
            transaction.payment_status,
            transaction.paymentmethod,
            transaction.reference,
            transaction.invoice_id,
            transaction.scheduleid,
            transaction.description,
            formatSeats(transaction.seats),
            transaction.id,
          ];

          return searchableValues.some((value) =>
            String(value ?? "")
              .toLowerCase()
              .includes(search)
          );
        });
      }

      return result;
    },
    []
  );

  useEffect(() => {
    const filtered = applyFilters(allTransactions, searchTerm, dateRange);
    setFilteredTransactions(filtered);
  }, [allTransactions, searchTerm, dateRange, applyFilters]);

  useEffect(() => {
    setPage(0);
  }, [searchTerm, dateRange]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };

  const handleDateRangeFilter = (range) => {
    if (!range || range.length === 0) {
      setDateRange([null, null]);
      return;
    }
    setDateRange(range);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const debouncedSearch = useMemo(
    () => debounce(handleSearch, debounceTimer),
    []
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const openViewModal = (transaction) => {
    setSelectedTransaction(transaction);
    setOpenView(true);
  };

  const handleDownloadCsv = () => {
    if (!filteredTransactions.length) {
      showToastError("No transactions available for download");
      return;
    }

    const headers = [
      "Transaction ID",
      "Merchant ID",
      "Terminal ID",
      "Customer Name",
      "Customer Email",
      "Customer Phone",
      "Payment Method",
      "Payment Status",
      "Amount",
      "Schedule ID",
      "Departure Date",
      "Seats",
      "Reference",
      "Invoice ID",
      "Description",
      "Created At",
      "Updated At",
    ];

    const rows = filteredTransactions.map((transaction) => [
      transaction.id,
      transaction.merchantid,
      transaction.terminalid,
      transaction.customer_name,
      transaction.customer_email,
      transaction.customer_phone,
      transaction.paymentmethod,
      transaction.payment_status,
      transaction.amount,
      transaction.scheduleid,
      transaction.departure_date,
      formatSeats(transaction.seats),
      transaction.reference,
      transaction.invoice_id,
      transaction.description,
      transaction.created_at,
      transaction.updated_at,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => {
            const value = cell ?? "";
            const stringValue = String(value).replace(/"/g, '""');
            if (stringValue.search(/[",\n]/g) >= 0) {
              return `"${stringValue}"`;
            }
            return stringValue;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `transport_transactions_${new Date().toISOString()}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    debouncedSearch.cancel();
    setSearchTerm("");
    setDateRange([null, null]);
    loadTransactions();
  };

  const paginatedTransactions = useMemo(() => {
    const startIndex = page * rowsPerPage;
    return filteredTransactions.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredTransactions, page, rowsPerPage]);

  return (
    <>
      <StyledTableSection1>
        <DateRangeFilter
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />

        <StyledButtonWrapper>
          <CustomSearchInput
            handleOnChange={(e) => debouncedSearch(e.target.value)}
            placeholder="Search transport transactions"
          />
          <CustomButton
            color={"primary"}
            text={"Download CSV"}
            onClick={handleDownloadCsv}
          />
          <CustomButton
            color={"secondary"}
            variant="outlined"
            text={"Reset"}
            onClick={resetFilters}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Customer</TableCell>
              <TableCell align="left">Payment Method</TableCell>
              <TableCell align="left">Payment Status</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Departure Date</TableCell>
              <TableCell align="left">Schedule ID</TableCell>
              <TableCell align="left">Reference</TableCell>
              <TableCell align="left">Created</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={12} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : paginatedTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={12} align="center">
                  No transport transactions to display
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((transaction, index) => (
                <TableRow key={transaction.id} hover>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.merchantid, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.terminalid, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    <Box display="flex" flexDirection="column">
                      <span>{highlightText(transaction.customer_name, searchTerm)}</span>
                      <span style={{ textTransform: "none", fontSize: "12px" }}>
                        {highlightText(transaction.customer_email || "", searchTerm)}
                      </span>
                    </Box>
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    {highlightText(transaction.paymentmethod, searchTerm)}
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    <CustomButton
                      text={transaction.payment_status}
                      color={getStatusColor(transaction.payment_status)}
                      variant="contained"
                      height="28px"
                      textColor="#ffffff"
                    />
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    {highlightText(formartToNaira(transaction.amount), searchTerm)}
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    {highlightText(transaction.departure_date, searchTerm)}
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    {highlightText(transaction.scheduleid, searchTerm)}
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    {highlightText(transaction.reference || "", searchTerm)}
                  </TableCell>
                  <TableCell align="left" style={{ textTransform: "none" }}>
                    <Box display="flex" flexDirection="column">
                      <span>{seperateDateTime(transaction.created_at)}</span>
                      <span style={{ fontSize: "12px" }}>
                        {seperateDateTime(transaction.created_at, "time")}
                      </span>
                    </Box>
                  </TableCell>
                  <TableCell align="left">
                    <IconButton onClick={() => openViewModal(transaction)}>
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </StyledTable>
        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={filteredTransactions.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[10, 25, 50]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openView}
        onCancel={() => setOpenView(false)}
        children={<View transaction={selectedTransaction} />}
      />
    </>
  );
}
