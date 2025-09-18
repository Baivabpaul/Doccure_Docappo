
import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  FormControl,
  FormHelperText,
  InputLabel,
  Select,
  Typography,
  Paper,
} from "@mui/material";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  databases,
  DOCTOR_COLLECTION_ID,
  APPOINTMENT_COLLECTION_ID,
  DATABASE_ID,
  DEPARTMENT_COLLECTION_ID,
  account
} from "../../../lib/serverconfig";
import { toast, Toaster } from "sonner";
import { ID, Models, Query } from "appwrite";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";

export enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

// --- Validation Schema ---
const schema = yup.object().shape({
  patient_name: yup.string().required("Patient name is required"),
  age: yup.number().required("Age is required").min(1).max(120),
  gender: yup
    .mixed<Gender>()
    .oneOf(Object.values(Gender), "Select a valid gender")
    .required("Gender is required"),
  phone_no: yup
    .string()
    .required("Phone number is required")
    .matches(/^\d{10}$/, "Phone number must be 10 digits"),
  email: yup.string().required("Email is required").email("Invalid email"),
  address: yup.string().required("Address is required"),
  department: yup.string().required("Select a department"),
  doctor_id: yup.string().required("Select a doctor"),
  appointmentDate: yup
    .string()
    .required("Select date")
    .test("is-future", "Appointment date must be in the future", (value) => {
      if (!value) return false;
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }),
  appointmentTime: yup.string().required("Select time"),
});

type FormData = yup.InferType<typeof schema>;

type Department = Models.Document & {
  department_id: string;
  dept_name: string;
  description: string;
};

type Doctor = Models.Document & {
  doc_name: string;
  departmentName: string;
  availDays?: string[];
  fees: string;
};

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

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
];

const createUniqueId = async (prefix?: string) => {
  const baseId = prefix ? `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` : ID.unique();
  return baseId;
};

const createDocumentWithRetry = async <T extends Models.Document>(
  databaseId: string,
  collectionId: string,
  data: T extends Models.DefaultDocument
    ? Models.DataWithoutDocumentKeys
    : Omit<T, keyof Models.Document>,
  maxRetries: number = 3,
  idPrefix?: string
): Promise<T> => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const uniqueId = await createUniqueId(idPrefix);
      return await databases.createDocument<T>(databaseId, collectionId, uniqueId, data);
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        error.message.includes("Document with the requested ID already exists") &&
        attempt < maxRetries
      ) {
        console.warn(`Attempt ${attempt} failed due to ID conflict, retrying...`);
        await new Promise(resolve => setTimeout(resolve, 100 * attempt));
        continue;
      }
      throw error;
    }
  }
  throw new Error("Failed to create document after maximum retries");
};

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <>{children}</>;
}

function ClientOnlyDatePicker({
  control,
  errors,
  selectedDoctorInfo,
}: {
  control: ReturnType<typeof useForm<FormData>>["control"];
  errors: Record<string, { message?: string }>;
  selectedDoctorInfo: Doctor | null;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted)
    return (
      <TextField
        label="Appointment Date"
        fullWidth
        margin="normal"
        disabled
        value="Loading..."
        error={!!errors.appointmentDate}
        helperText={errors.appointmentDate?.message}
      />
    );

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Controller
        name="appointmentDate"
        control={control}
        defaultValue=""
        render={({ field }) => (
          <DatePicker
            label="Appointment Date"
            value={field.value ? dayjs(field.value) : null}
            onChange={(date: Dayjs | null) =>
              field.onChange(date ? date.format("YYYY-MM-DD") : "")
            }
            shouldDisableDate={(date) => {
              const today = dayjs().startOf("day");
              if (date.isBefore(today)) return true;
              if (selectedDoctorInfo?.availDays) {
                const dayNames = [
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ];
                return !selectedDoctorInfo.availDays.includes(dayNames[date.day()]);
              }
              return false;
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                margin: "normal",
                error: !!errors.appointmentDate,
                helperText: errors.appointmentDate?.message,
              },
            }}
          />
        )}
      />
    </LocalizationProvider>
  );
}


export default function AppointmentForm() {

  const queryClient = useQueryClient();
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);

  const { control, handleSubmit, watch, reset, formState: { errors }, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      patient_name: "",
      age: undefined as unknown as number,
      gender: undefined,
      phone_no: "",
      email: "",
      address: "",
      department: "",
      doctor_id: "",
      appointmentDate: "",
      appointmentTime: "",
    },
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const sessionUser = await account.get();
        setUser(sessionUser);
        if (sessionUser.name) setValue("patient_name", sessionUser.name);
        if (sessionUser.email) setValue("email", sessionUser.email);
        // if (sessionUser.$id) setValue("patientId", sessionUser.$id); 
      } catch (_err: unknown) {
        void _err;
        console.log("User not logged in");
      }
    };
    fetchUser();
  }, [setValue]);

  const selectedDepartment = watch("department");
  const selectedDoctorId = watch("doctor_id");
  const selectedDate = watch("appointmentDate");

  const { data: departments = [] } = useQuery<Department[]>({
    queryKey: ["departments"],
    queryFn: async () => {
      const res = await databases.listDocuments<Department>(DATABASE_ID, DEPARTMENT_COLLECTION_ID);
      return res.documents || [];
    },
  });

  const { data: availableDoctors = [] } = useQuery<Doctor[]>({
    queryKey: ["doctors", selectedDepartment],
    enabled: !!selectedDepartment,
    queryFn: async () => {
      const department = departments.find((dep) => dep.$id === selectedDepartment);
      if (!department) return [];
      const res = await databases.listDocuments<Doctor>(DATABASE_ID, DOCTOR_COLLECTION_ID, [
        Query.equal("departmentName", department.dept_name),
      ]);
      return res.documents || [];
    },
  });

  const selectedDoctorInfo = availableDoctors.find((doc) => doc.$id === selectedDoctorId) || null;

  const { data: bookedAppointments = [] } = useQuery<Appointment[]>({
    queryKey: ["bookedAppointments", selectedDoctorId, selectedDate],
    enabled: !!selectedDoctorId && !!selectedDate,
    queryFn: async () => {
      const res = await databases.listDocuments<Appointment>(
        DATABASE_ID,
        APPOINTMENT_COLLECTION_ID,
        [Query.equal("doctor_id", selectedDoctorId)]
      );

      return res.documents.filter(app => {
        const appDate = app.appointmentTime.includes('T')
          ? app.appointmentTime.split('T')[0]
          : app.appointmentTime.substring(0, 10);
        return appDate === selectedDate;
      });
    },
  });

  const mutation = useMutation({
    mutationFn: async (formData: FormData) => {
      if (!user) throw new Error("You must be logged in to book an appointment.");

      const department = departments.find((dep) => dep.$id === formData.department);
      const doctor = availableDoctors.find((doc) => doc.$id === formData.doctor_id);
      if (!department || !doctor) throw new Error("Invalid department or doctor selection");

      const appointmentDateTime = `${formData.appointmentDate}T${formData.appointmentTime}:00`;

      const existingAppointmentQuery = await databases.listDocuments<Appointment>(DATABASE_ID, APPOINTMENT_COLLECTION_ID, [
        Query.equal("doctor_id", formData.doctor_id),
        Query.equal("appointmentTime", appointmentDateTime),
      ]);

      if (existingAppointmentQuery.total > 0) {
        throw new Error("This time slot is already booked. Please select another time.");
      }

      const appointmentData: Omit<Appointment, keyof Models.Document> = {
        patient_name: formData.patient_name,
        gender: formData.gender,
        age: formData.age.toString(),
        Department: department.dept_name,
        doctor_name: doctor.doc_name,
        doctor_id: doctor.$id,
        appointmentTime: appointmentDateTime,
        patientId: user.$id, // use logged-in user $id
      };

      return await createDocumentWithRetry<Appointment>(DATABASE_ID, APPOINTMENT_COLLECTION_ID, appointmentData, 4, "appointment");
    },
    onSuccess: () => {
      toast.success("Appointment booked successfully!", {
        duration: 5000
      });
      reset();
      queryClient.invalidateQueries({ queryKey: ["bookedAppointments"] });
    },
    onError: (error: unknown) => {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to book appointment. Please try again.");
      }
    },
  });

  const availableTimeSlots = TIME_SLOTS.map(time => {
    // const dateTimeISO = selectedDate ? dayjs(`${selectedDate}T${time}`).toISOString() : null;
    const isBooked = bookedAppointments.some(app => app.appointmentTime.split('T')[1].substring(0, 5) === time);
    const isPast = selectedDate === dayjs().format("YYYY-MM-DD") && dayjs().isAfter(dayjs(`${selectedDate}T${time}`));
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const selectedDay = selectedDate ? dayNames[new Date(selectedDate).getDay()] : null;
    const doctorAvailableToday = selectedDoctorInfo?.availDays?.includes(selectedDay || "") ?? true;

    return { time, disabled: !selectedDate || !selectedDoctorId || !doctorAvailableToday || isPast || isBooked };
  });

  const onSubmit: SubmitHandler<FormData> = (data) => mutation.mutate(data);

  return (
    <>
      <Header />
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", px: 2, py: 4, background: "linear-gradient(135deg, #6D83F2, #A0C4FF)" }}>
        <Toaster />
        <Paper sx={{ p: { xs: 3, sm: 4 }, borderRadius: 5, maxWidth: 650, width: "100%", bgcolor: "rgba(255, 255, 255, 0.98)", backdropFilter: "blur(10px)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
          <Typography variant="h4" component="h1" fontWeight="bold" textAlign="center" gutterBottom sx={{ background: "linear-gradient(90deg,#6D83F2,#3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Book Your Appointment
          </Typography>
          <Typography variant="body1" textAlign="center" color="text.secondary" mb={4}>
            Fill in your details to schedule a consultation with our doctors
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Patient Fields */}
            <Controller name="patient_name" control={control} render={({ field }) => <TextField {...field} label="Patient Full Name" fullWidth margin="normal" error={!!errors.patient_name} helperText={errors.patient_name?.message} />} />
            <Controller name="age" control={control} render={({ field }) => <TextField {...field} label="Age" type="number" fullWidth margin="normal" error={!!errors.age} helperText={errors.age?.message} onChange={(e) => field.onChange(e.target.value === "" ? undefined : Number(e.target.value))} value={field.value === undefined ? "" : field.value} />} />
            <Controller name="gender" control={control} render={({ field }) => (
              <FormControl fullWidth margin="normal" error={!!errors.gender}>
                <InputLabel>Gender</InputLabel>
                <Select {...field} value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value as Gender)} label="Gender">
                  <MenuItem value={undefined}>Select Gender</MenuItem>
                  {Object.values(Gender).map((g) => <MenuItem key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</MenuItem>)}
                </Select>
                <FormHelperText>{errors.gender?.message}</FormHelperText>
              </FormControl>
            )} />
            <Controller name="phone_no" control={control} render={({ field }) => <TextField {...field} label="Phone Number" fullWidth margin="normal" error={!!errors.phone_no} helperText={errors.phone_no?.message} />} />
            <Controller name="email" control={control} render={({ field }) => <TextField {...field} label="Email" type="email" fullWidth margin="normal" error={!!errors.email} helperText={errors.email?.message} />} />
            <Controller name="address" control={control} render={({ field }) => <TextField {...field} label="Address" fullWidth margin="normal" multiline rows={2} error={!!errors.address} helperText={errors.address?.message} />} />

            {/* Department & Doctor */}
            <Controller name="department" control={control} render={({ field }) => (
              <FormControl fullWidth margin="normal" error={!!errors.department}>
                <InputLabel>Department</InputLabel>
                <Select {...field} value={field.value || ""} onChange={(e) => field.onChange(e.target.value)} label="Department">
                  {departments.map((dep) => <MenuItem key={dep.$id} value={dep.$id}>{dep.dept_name}</MenuItem>)}
                </Select>
                <FormHelperText>{errors.department?.message}</FormHelperText>
              </FormControl>
            )} />
            <Controller name="doctor_id" control={control} render={({ field }) => (
              <FormControl fullWidth margin="normal" error={!!errors.doctor_id}>
                <InputLabel>Doctor</InputLabel>
                <Select {...field} disabled={!selectedDepartment} value={field.value || ""} onChange={(e) => field.onChange(e.target.value)} label="Doctor">
                  {availableDoctors.length > 0 ? availableDoctors.map((doc) => <MenuItem key={doc.$id} value={doc.$id}>{doc.doc_name} ({doc.availDays?.join(',')})</MenuItem>) : <MenuItem disabled>{selectedDepartment ? "No doctors available" : "Select a department first"}</MenuItem>}
                </Select>
                <FormHelperText>{errors.doctor_id?.message}</FormHelperText>
              </FormControl>
            )} />

            {selectedDoctorInfo?.availDays && <Box sx={{ fontSize: 12, color: "gray", mb: 1 }}>Doctor available on: {selectedDoctorInfo.availDays.join(", ")}</Box>}

            {/* Date & Time */}
            <ClientOnlyDatePicker control={control} errors={errors} selectedDoctorInfo={selectedDoctorInfo} />

            <ClientOnly>
              <Controller
                name="appointmentTime"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <FormControl fullWidth margin="normal" error={!!errors.appointmentTime}>
                    <InputLabel>Appointment Time</InputLabel>
                    <Select {...field} value={field.value || ""} onChange={(e) => field.onChange(e.target.value)} label="Appointment Time">
                      {availableTimeSlots.map(slot => (
                        <MenuItem key={slot.time} value={slot.time} disabled={slot.disabled}>
                          {slot.time}{slot.disabled ? " (Unavailable)" : ""}
                        </MenuItem>
                      ))}
                    </Select>
                    <FormHelperText>
                      {errors.appointmentTime?.message || `${availableTimeSlots.filter(s => !s.disabled).length} slots available`}
                    </FormHelperText>
                  </FormControl>
                )}
              />
            </ClientOnly>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: "bold",
                borderRadius: 3,
                fontSize: "1rem",
                letterSpacing: 0.5,
                textTransform: "none",
                boxShadow: "0 4px 12px rgba(59,130,246,0.4)",
                background: "linear-gradient(90deg, #6D83F2, #3B82F6)",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "linear-gradient(90deg, #5A6FD9, #2563EB)",
                  boxShadow: "0 6px 16px rgba(37,99,235,0.45)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Book Appointment
            </Button>

          </form>
        </Paper>
      </Box>
      <Footer />
    </>

  );
}










