import { Box, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import Header from "../../components/Header";

const rows = [
  { id: 1, name: "Name 1", email: "text1@mail.com", age: 35, phone: "9800661027", role: "admin" },
  { id: 2, name: "Name 2", email: "text2@mail.com", age: 42, phone: "9800661027", role: "manager" },
  { id: 3, name: "Name 3", email: "text3@mail.com", age: 28, phone: "9800661027", role: "user" },
  { id: 4, name: "Name 4", email: "text4@mail.com", age: 31, phone: "9800661027", role: "admin" },
];

const TeamRegistry = () => (
  <Box>
    <Header title="Manage Team" subtitle="Manage your team" />
    <Box sx={{ bgcolor: "black", border: "1px solid gray" }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: "black" }}>
            {["ID", "Name", "Email", "Age", "Phone", "Role"].map(h => (
              <TableCell key={h} sx={{ color: "orange", fontWeight: "bold", borderBottom: "1px solid gray" }}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell sx={{ color: "white", borderBottom: "1px  gray" }}>{r.id}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px  gray" }}>{r.name}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px  gray" }}>{r.email}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px  gray" }}>{r.age}</TableCell>
              <TableCell sx={{ color: "white", borderBottom: "1px  gray" }}>{r.phone}</TableCell>
              <TableCell sx={{ 
                color: r.role === "admin" ? "white" : "gray",
                fontWeight: r.role === "admin" ? "bold" : "normal",
                borderBottom: "1px  gray"
              }}>
                {r.role}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  </Box>
);

export default TeamRegistry;
