
import React, { useEffect, useState } from "react";
import { databases, account } from "../../../lib/serverconfig";
import { Query , Models } from "appwrite";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Divider,
  Paper,
} from "@mui/material";

import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";

import {
  DATABASE_ID,
  APPOINTMENT_COLLECTION_ID,
  DOCTOR_COLLECTION_ID,
} from "../../../lib/serverconfig";


export enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

// type Doctor = Models.Document & {
//   doc_name: string;
//   departmentName: string;
//   availDays?: string[];
//   fees: string;
// };

type Appointment = Models.Document & {
  patient_name: string;
  gender: Gender;
  age: string;
  Department: string;
  doctor_name: string;
  doctor_id: string;
  appointmentTime: string;
  patientId: string;
};

export default function MyAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Reschedule dialog state
  const [open, setOpen] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [noDatesAvailable, setNoDatesAvailable] = useState(false);
  const [rescheduleLoading, setRescheduleLoading] = useState(false);
  const [rescheduleError, setRescheduleError] = useState("");
  const [doctorNotFound, setDoctorNotFound] = useState(false);

  // Confirmation dialog states
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [rescheduleConfirmOpen, setRescheduleConfirmOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null)
  const [appointmentToReschedule, setAppointmentToReschedule] = useState<Appointment | null>(null)

  // Helper functions to format appointment times
  const formatAppointmentTime = (appointmentTime: string) => {
    if (appointmentTime.includes("T")) {
      return appointmentTime.split("T")[1].substring(0, 5);
    } else {
      return appointmentTime.substring(11, 16);
    }
  };

  const formatAppointmentDate = (appointmentTime: string) => {
    if (appointmentTime.includes("T")) {
      return appointmentTime.split("T")[0];
    } else {
      return appointmentTime.substring(0, 10);
    }
  };

  // Fetch appointments of logged-in user
  const fetchAppointments = async () => {
  try {
    const user = await account.get();
    const res = await databases.listDocuments(
      DATABASE_ID,
      APPOINTMENT_COLLECTION_ID,
      [Query.equal("patientId", user.$id)]
    );

    
    const mappedAppointments: Appointment[] = res.documents.map((doc) => ({
      $id: doc.$id,
      $collectionId: doc.$collectionId,
      $databaseId: doc.$databaseId,
      $createdAt: doc.$createdAt,
      $updatedAt: doc.$updatedAt,
      $permissions: doc.$permissions,
      $sequence: doc.$sequence, 
      patient_name: doc.patient_name as string,
      gender: doc.gender as Gender, 
      age: doc.age as string,
      Department: doc.Department as string,
      doctor_name: doc.doctor_name as string,
      doctor_id: doc.doctor_id as string,
      appointmentTime: doc.appointmentTime as string,
      patientId: doc.patientId as string,
    }));

    setAppointments(mappedAppointments);
  } catch (err) {
    console.error("Error fetching appointments:", err);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchAppointments();
  }, []);

  // Open cancel confirmation dialog
  const openCancelConfirmation = (appt: Appointment) => {
    setAppointmentToCancel(appt);
    setCancelConfirmOpen(true);
  };

  // Cancel appointment after confirmation
  const confirmCancelAppointment = async () => {
    if (!appointmentToCancel) return;

    try {
      await databases.deleteDocument(
        DATABASE_ID,
        APPOINTMENT_COLLECTION_ID,
        appointmentToCancel.$id
      );
      setAppointments((prev) => prev.filter((a) => a.$id !== appointmentToCancel.$id));
    } catch (err) {
      console.error("Error deleting appointment:", err);
    } finally {
      setCancelConfirmOpen(false);
      setAppointmentToCancel(null);
    }
  };

  // Generate dates based on doctor's available days
  const generateAvailableDates = (availDays: string[]) => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);

      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const dayName = dayNames[date.getDay()];

      if (availDays.includes(dayName)) {
        const formattedDate = date.toISOString().split("T")[0];
        dates.push(formattedDate);
      }
    }

    return dates;
  };

  // Get next available time slot
  const getNextAvailableTime = (selectedDate: string) => {
    const now = new Date();
    const today = new Date().toISOString().split("T")[0];

    if (selectedDate === today) {
      const currentTime = now.getHours() * 60 + now.getMinutes();

      for (const time of availableTimes) {
        const [hours, minutes] = time.split(":").map(Number);
        const timeInMinutes = hours * 60 + minutes;
        if (timeInMinutes > currentTime + 30) {
          return time;
        }
      }
      return availableTimes[0] || "";
    }
    return availableTimes[0] || "";
  };

  // Open reschedule confirmation dialog
  const openRescheduleConfirmation = (appt: Appointment) => {
    setAppointmentToReschedule(appt);
    setRescheduleConfirmOpen(true);
  };

  const confirmStartReschedule = async () => {
    if (!appointmentToReschedule) return;
    setRescheduleConfirmOpen(false);
    await handleReschedule(appointmentToReschedule);
    setAppointmentToReschedule(null);
  };

  const handleReschedule = async (appt: Appointment) => {
    setSelectedAppt(appt);
    setNoDatesAvailable(false);
    setRescheduleError("");
    setDoctorNotFound(false);
    setRescheduleLoading(true);
    setAvailableDates([]);
    setAvailableTimes([]);
    setNewDate("");
    setNewTime("");

    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        DOCTOR_COLLECTION_ID,
        [Query.equal("$id", appt.doctor_id)]
      );

      if (res.documents.length === 0) {
        setDoctorNotFound(true);
        setRescheduleError("Doctor information not found");
        setRescheduleLoading(false);
        return;
      }

      const doctor = res.documents[0];
      let availDays: string[] = [];

      if (Array.isArray(doctor.availDays)) {
        availDays = doctor.availDays.map((d: string) =>
          typeof d === "string" ? d.trim() : String(d).trim()
        );
      } else if (doctor.availDays && typeof doctor.availDays === "object") {
        availDays = Object.values(doctor.availDays).map((d: unknown) => String(d).trim());
      } else if (typeof doctor.availDays === "string") {
        availDays = doctor.availDays.split(",").map((d: string) => d.trim());
      }

      if (availDays.length === 0) {
        setNoDatesAvailable(true);
        setRescheduleLoading(false);
        return;
      }

      const dates = generateAvailableDates(availDays);
      setAvailableDates(dates);

      if (dates.length === 0) {
        setNoDatesAvailable(true);
        setRescheduleLoading(false);
        return;
      }

      const times: string[] = [];
      for (let hour = 9; hour < 17; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
          const timeString = `${hour.toString().padStart(2, "0")}:${minute
            .toString()
            .padStart(2, "0")}`;
          times.push(timeString);
        }
      }
      setAvailableTimes(times);

      const nextAvailableDate = dates[0];
      const nextAvailableTime = getNextAvailableTime(nextAvailableDate);

      setNewDate(nextAvailableDate);
      setNewTime(nextAvailableTime);
    } catch (err) {
      console.error("Error fetching doctor information:", err);
      setNoDatesAvailable(true);
      setRescheduleError("Failed to load doctor availability");
    } finally {
      setRescheduleLoading(false);
    }

    setOpen(true);
  };

  const handleDateChange = (date: string) => {
    setNewDate(date);
    const nextAvailableTime = getNextAvailableTime(date);
    setNewTime(nextAvailableTime);
  };

  const saveReschedule = async () => {
    if (!selectedAppt || !newDate || !newTime) return;

    setRescheduleLoading(true);
    setRescheduleError("");

    try {
      const newDateTime = `${newDate}T${newTime}:00`;

      await databases.updateDocument(
        DATABASE_ID,
        APPOINTMENT_COLLECTION_ID,
        selectedAppt.$id,
        {
          appointmentTime: newDateTime,
        }
      );

      await fetchAppointments();
      setOpen(false);
    } catch (err) {
      console.error("Error updating appointment:", err);
      setRescheduleError("Failed to reschedule appointment");
    } finally {
      setRescheduleLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <Header />
      <Box p={6}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          My Appointments
        </Typography>

        {appointments.length === 0 ? (
          <Paper
            elevation={2}
            sx={{ p: 4, textAlign: "center", borderRadius: 3, bgcolor: "grey.50" }}
          >
            <Typography variant="h6" color="text.secondary">
              No appointments found.
            </Typography>
          </Paper>
        ) : (
          appointments.map((appt) => (
            <Card
              key={appt.$id}
              sx={{
                mb: 3,
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6 },
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {appt.doctor_name}
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography color="text.secondary">
                  <b>Date:</b> {formatAppointmentDate(appt.appointmentTime)}
                </Typography>
                <Typography color="text.secondary">
                  <b>Time:</b> {formatAppointmentTime(appt.appointmentTime)}
                </Typography>
                <Typography color="text.secondary">
                  <b>Department:</b> {appt.Department}
                </Typography>
                <Typography color="text.secondary">
                  <b>Patient:</b> {appt.patient_name} ({appt.age}, {appt.gender})
                </Typography>

                <Box mt={3} display="flex" gap={2}>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => openCancelConfirmation(appt)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => openRescheduleConfirmation(appt)}
                  >
                    Reschedule
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))
        )}

        {/* Cancel Confirmation Dialog */}
        <Dialog
          open={cancelConfirmOpen}
          onClose={() => setCancelConfirmOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Confirm Cancellation</DialogTitle>
          <Divider />
          <DialogContent sx={{ py: 3 }}>
            <Typography>
              Are you sure you want to cancel your appointment with{" "}
              <b>{appointmentToCancel?.doctor_name}</b> on{" "}
              {appointmentToCancel ? formatAppointmentDate(appointmentToCancel.appointmentTime) : ""}
              ?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setCancelConfirmOpen(false)}>No, Keep</Button>
            <Button
              onClick={confirmCancelAppointment}
              variant="contained"
              color="error"
            >
              Yes, Cancel
            </Button>
          </DialogActions>
        </Dialog>

        {/* Reschedule Confirmation Dialog */}
        <Dialog
          open={rescheduleConfirmOpen}
          onClose={() => setRescheduleConfirmOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Confirm Reschedule</DialogTitle>
          <Divider />
          <DialogContent sx={{ py: 3 }}>
            <Typography>
              Are you sure you want to reschedule your appointment with{" "}
              <b>{appointmentToReschedule?.doctor_name}</b> on{" "}
              {appointmentToReschedule
                ? formatAppointmentDate(appointmentToReschedule.appointmentTime)
                : ""}
              ?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setRescheduleConfirmOpen(false)}>No, Keep</Button>
            <Button
              onClick={confirmStartReschedule}
              variant="contained"
              color="primary"
            >
              Yes, Reschedule
            </Button>
          </DialogActions>
        </Dialog>

        {/* Reschedule Dialog */}
        <Dialog
          open={open}
          onClose={() => !rescheduleLoading && setOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Reschedule Appointment</DialogTitle>
          <Divider />
          <DialogContent sx={{ py: 3 }}>
            {rescheduleLoading && (
              <Box display="flex" justifyContent="center" alignItems="center" py={2}>
                <CircularProgress size={24} sx={{ mr: 2 }} />
                <Typography>Loading availability...</Typography>
              </Box>
            )}

            {rescheduleError && !rescheduleLoading && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {rescheduleError}
              </Alert>
            )}

            {noDatesAvailable && !rescheduleLoading && !doctorNotFound && (
              <Alert severity="info" sx={{ mb: 2 }}>
                No dates available for this doctor. Please try again later or
                contact the clinic.
              </Alert>
            )}

            {!rescheduleLoading && !doctorNotFound && !noDatesAvailable && (
              <>
                <FormControl fullWidth margin="normal">
                  <InputLabel>New Date</InputLabel>
                  <Select
                    value={newDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    label="New Date"
                  >
                    {availableDates.map((date) => (
                      <MenuItem key={date} value={date}>
                        {new Date(date).toLocaleDateString()} (
                        {new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                        })}
                        )
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth margin="normal">
                  <InputLabel>New Time</InputLabel>
                  <Select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    label="New Time"
                  >
                    {availableTimes.map((time) => (
                      <MenuItem key={time} value={time}>
                        {time}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setOpen(false)} disabled={rescheduleLoading}>
              Cancel
            </Button>
            <Button
              onClick={saveReschedule}
              variant="contained"
              disabled={
                rescheduleLoading || doctorNotFound || noDatesAvailable || !newDate || !newTime
              }
            >
              {rescheduleLoading ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
      <Footer />
    </>
  );
}

