import { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { ColorModeContext, useThemeMemo, themeSettings } from "./theme";

import Analytics from "./scenes/dashboard";
import TeamRegistry from "./scenes/team";
import RegistryContacts from "./scenes/contacts";
import Invoices from "./scenes/invoices";
import Profile from "./scenes/form";
import BarChart from "./scenes/bar";
import PieChart from "./scenes/pie";
import DataChart from "./scenes/line";
import Faq from "./scenes/faq";
import Calendar from "./scenes/calendar/calendar";
import GlobalMap from "./scenes/geography";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";

function App() {
  const colorMode = useThemeMemo();
  const theme = useMemo(() => createTheme(themeSettings(colorMode.mode)), [colorMode.mode]);
  const [navVisible, setNavVisible] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar isExpanded={navVisible} />
          <main className="content" style={{ display: "flex", flexDirection: "column" }}>
            <Topbar onSidebarToggle={() => setNavVisible(!navVisible)} />
            <div style={{ flexGrow: 1, overflowY: "auto", padding: "20px" }}>
              <Routes>
                <Route index element={<Analytics />} />
                <Route path="team" element={<TeamRegistry />} />
                <Route path="contacts" element={<RegistryContacts />} />
                <Route path="invoices" element={<Invoices />} />
                <Route path="form" element={<Profile />} />
                <Route path="bar" element={<BarChart />} />
                <Route path="pie" element={<PieChart />} />
                <Route path="line" element={<DataChart />} />
                <Route path="faq" element={<Faq />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="geography" element={<GlobalMap />} />
              </Routes>
            </div>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
