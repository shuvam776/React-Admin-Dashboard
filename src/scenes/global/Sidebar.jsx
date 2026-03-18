import { Sidebar as ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import { tokens } from "../../theme";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";

const menuItems = [

  { title: "Manage Team", to: "/team", icon: <PeopleOutlinedIcon /> },
  { title: "Contacts", to: "/contacts", icon: <ContactsOutlinedIcon /> },
  { title: "Invoices", to: "/invoices", icon: <ReceiptOutlinedIcon /> },

  { title: "Profile Form", to: "/form", icon: <PersonOutlinedIcon /> },
  { title: "Calendar", to: "/calendar", icon: <CalendarTodayOutlinedIcon /> },
  { title: "FAQ", to: "/faq", icon: <HelpOutlineOutlinedIcon /> },

  { title: "Bar Chart", to: "/bar", icon: <BarChartOutlinedIcon /> },
  { title: "Pie Chart", to: "/pie", icon: <PieChartOutlineOutlinedIcon /> },
  { title: "Line Chart", to: "/line", icon: <TimelineOutlinedIcon /> },
  { title: "Geography", to: "/geography", icon: <MapOutlinedIcon /> },
];

const Sidebar = ({ isExpanded }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box height="100vh" sx={{
      "& .pro-sidebar-inner": {
        background: `${colors.primary[400]} !important`,
      },
      "& .pro-icon-wrapper": {
        backgroundColor: "transparent !important",
      },
      "& .pro-inner-item": {
        padding: "5px 35px 5px 20px !important",
      },
      "& .pro-inner-item:hover": {
        color: "#868dfb !important",
      },
      "& .pro-menu-item.active": {
        color: "#6870fa !important",
      },
    }}>
      <ProSidebar collapsed={!isExpanded} backgroundColor={colors.primary[400]}>
        <Menu>

          {/* Header */}
          <MenuItem>
            {isExpanded && (
              <Typography variant="h4" color={colors.grey[100]} ml={1}>
                ADMINIS
              </Typography>
            )}
          </MenuItem>

          {/* Menu Items */}
          {menuItems.map((item) => (
            <MenuItem
              key={item.title}
              icon={item.icon}
              component={<Link to={item.to} />}
              hover={{ backgroundColor: "#000000" }}
            >
              {item.title}
            </MenuItem>
          ))}

        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;