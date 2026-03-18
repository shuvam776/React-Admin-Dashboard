import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import { formatDate } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
 
const Calendar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [events, setEvents] = useState([]);

  const addEvent = (info) => {
    const title = prompt("Event title");
    const calendar = info.view.calendar;
    calendar.unselect();

    if (title) {
      calendar.addEvent({
        id: `${info.dateStr}-${title}`,
        title,
        start: info.startStr,
        end: info.endStr,
        allDay: info.allDay,
      });
    }
  };

  const deleteEvent = (info) => {
    if (window.confirm(`Delete '${info.event.title}'?`)) {
      info.event.remove();
    }
  };

  return (
    <Box m="20px">
      <Header title="Calendar" subtitle="Interactive Events" />

      <Box display="flex" gap="15px">

        {/* Event List */}
        <Box flex="1" bgcolor={colors.primary[400]} p="15px" borderRadius="4px">
          <Typography variant="h6">Events</Typography>

          <List>
            {events.map((event) => (
              <ListItem key={event.id}>
                <ListItemText
                  primary={event.title}
                  secondary={
                    <Typography variant="body2">
                      {formatDate(event.start, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Calendar */}
        <Box flex="3">
          <FullCalendar
            height="75vh"
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,listMonth",
            }}
            initialView="dayGridMonth"
            selectable
            editable
            select={addEvent}
            eventClick={deleteEvent}
            eventsSet={setEvents}
          />
        </Box>

      </Box>
    </Box>
  );
};

export default Calendar;