import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import Header from "../../components/Header";

const rows = [
  { id: "001", user: "text1", date: "2026-03-01", amount: "$43.95", paid: true },
  { id: "002", user: "text2", date: "2026-03-05", amount: "$133.45", paid: false },
  { id: "003", user: "text3", date: "2026-03-08", amount: "$22.00", paid: true },
  { id: "004", user: "text4", date: "2026-03-10", amount: "$78.50", paid: false },
];

const Invoices = () => (
  <Box>
    <Header title="Invoices" subtitle="Text 1" />
    <Box sx={{ bgcolor: "black", border: "1px solid gray" }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: "black" }}>
            {["ID", "User", "Date", "Amount", "Status"].map(h => (
              <TableCell key={h} sx={{ color: "orange", fontWeight: "bold", borderBottom: "1px solid gray" }}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell sx={{ color: "white", borderBottom: "1px solid gray" }}>{r.id}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px solid gray" }}>{r.user}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px solid gray" }}>{r.date}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px solid gray" }}>{r.amount}</TableCell>
              <TableCell sx={{ color: r.paid ? "orange" : "gray", borderBottom: "1px solid gray" }}>
                {r.paid ? "Paid" : "Pending"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  </Box>
);

export default Invoices;
