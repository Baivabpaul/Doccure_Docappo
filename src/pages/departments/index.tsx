import React, { useState, useMemo, useEffect } from "react";
import Header from "@/layout/header/header";
import Footer from "@/layout/footer/footer";
import { useQuery } from "@tanstack/react-query";
import {
  databases,
  DATABASE_ID,
  DOCTOR_COLLECTION_ID,
  DEPARTMENT_COLLECTION_ID,
} from "../../../lib/serverconfig";
import {
  Box,
  TextField,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
  Pagination,
  Drawer,
  IconButton,
  Chip,
  Slider,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Button,
  useMediaQuery,
  useTheme,
  Container,
  alpha,
  Paper,
  InputAdornment,
  Divider,
} from "@mui/material";
import {
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Close as CloseIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  Star as StarIcon,
} from "@mui/icons-material";
import { Query, AppwriteException } from "appwrite";


type Doctor = {
  $id: string;
  doc_id: string;
  doc_name: string;
  doc_age: string;
  departmentName: string;
  fees: string;
  availDays: string[];
  rating: number;
};

type Department = {
  $id: string;
  department_id: string;
  dept_name: string;
  description: string;
};


const DAYS_OPTIONS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const AboutUsSection = () => {
  const theme = useTheme();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "relative",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundImage: `url('/images/department1.avif')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        "::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.7))",
          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{ position: "relative", zIndex: 2 }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontSize: isMobile ? "2.5rem" : isTablet ? "3rem" : "4.2rem",
            fontWeight: 700,
            mb: 1,
            color: "#0bf7e3ff",
          }}
        >
          Our Departments
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "rgba(255,255,255,0.85)",
            fontWeight: 400,
            maxWidth: "600px",
            mx: "auto",
          }}
        >
          Explore our best expert doctors to consult your health and take the
          best care and medications suggested for you
        </Typography>
      </Container>
    </Box>
  );
};


const DepartmentsPage = () => {
  const [search, setSearch] = useState(""); // storing the search query text 
  const [filters, setFilters] = useState({
    department: "",
    minFees: 0,
    maxFees: 3000,
    selectedDays: [] as string[],
    minRating: 0,
  }); // object to store filter criteria

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false); // mobile filter drawer visibility
  const [doctorsWithRatings, setDoctorsWithRatings] = useState<Doctor[]>([]); // Doctors with random ratings
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const theme = useTheme(); // MUI theme for responsive design
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // Check if screen is mobile
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm")); // Check if screen is small mobile

  // Queries
  const {
    data: allDoctors,
    isLoading: isLoadingDoctors,
    error: doctorsError,
    refetch: refetchDoctors,
  } = useQuery<Doctor[], AppwriteException>({
    queryKey: ["doctors"],
    // expected return type an array of Doctor objects
    queryFn: async (): Promise<Doctor[]> => {
      const response = await databases.listDocuments(
        DATABASE_ID,
        DOCTOR_COLLECTION_ID,
        [Query.limit(100)]
      );
      return response.documents.map((doc) => ({
        $id: doc.$id,
        doc_id: doc.doc_id as string,
        doc_name: doc.doc_name as string,
        doc_age: doc.doc_age as string,
        departmentName: doc.departmentName as string,
        fees: doc.fees as string,
        availDays: (doc.availDays as string[]) || [],
        rating: 0,
      }));
    },
    retry: 2,
  });

  const {
    data: allDepartments,
    isLoading: isLoadingDepartments,
    error: departmentsError,
    refetch: refetchDepartments,
  } = useQuery<Department[], AppwriteException>({
    queryKey: ["departments"],
    queryFn: async (): Promise<Department[]> => {
      const response = await databases.listDocuments(
        DATABASE_ID,
        DEPARTMENT_COLLECTION_ID,
        [Query.limit(100)]
      );
      return response.documents.map((doc) => ({
        $id: doc.$id,
        department_id: doc.department_id as string,
        dept_name: doc.dept_name as string,
        description: doc.description as string,
      }));
    },
    retry: 2,
  });

  useEffect(() => {
    if (allDoctors && allDoctors.length > 0) {
      const doctorsWithRandomRatings = allDoctors.map((doctor) => ({
        ...doctor,
        rating: Number((Math.random() * 5).toFixed(1)),
      }));

      setDoctorsWithRatings(doctorsWithRandomRatings);
    }
  }, [allDoctors]);


  const isLoading = isLoadingDoctors || isLoadingDepartments;

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.department) count++;
    if (filters.minFees > 0 || filters.maxFees < 3000) count++;
    if (filters.selectedDays.length > 0) count++;
    if (filters.minRating > 0) count++;
    return count;
  }, [filters]);



  const filteredDoctors = useMemo(() => {

    if (!doctorsWithRatings.length) return [];
    return doctorsWithRatings.filter((doctor) => {
      const searchLower = search.toLowerCase();

      const matchesSearch =
        search === "" ||
        doctor.departmentName.toLowerCase().includes(searchLower) ||
        doctor.doc_name.toLowerCase().includes(searchLower);


      const matchesDepartment =
        !filters.department ||
        doctor.departmentName.toLowerCase() ===
        filters.department.toLowerCase();

      const doctorFees = parseInt(doctor.fees) || 0;
      const matchesFees =
        doctorFees >= filters.minFees && doctorFees <= filters.maxFees;

      const matchesDays =
        !filters.selectedDays.length ||
        filters.selectedDays.some((day) => doctor.availDays.includes(day));

      const matchesRating = doctor.rating >= filters.minRating;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesFees &&
        matchesDays &&
        matchesRating
      );
    });
  }, [doctorsWithRatings, search, filters]);


  const paginatedDoctors = useMemo(() => {
    const start = (page - 1) * itemsPerPage; 
    return filteredDoctors.slice(start, start + itemsPerPage); 
  }, [filteredDoctors, page]); 


  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    setPage(1);
  }, [search, filters]);

  const handleFilterChange = (filterName: string, value: string | number | string[]) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
  };

  const clearAllFilters = () => {
    setFilters({
      department: "",
      minFees: 0,
      maxFees: 5000,
      selectedDays: [],
      minRating: 0,
    });
    setSearch("");
  };

  const toggleDaySelection = (day: string) => {
    setFilters((prev) =>
      prev.selectedDays.includes(day)
        ? { ...prev, selectedDays: prev.selectedDays.filter((d) => d !== day) }
        : { ...prev, selectedDays: [...prev.selectedDays, day] }
    );
  };

  const filtersSidebar = (
    <Box sx={{ width: 280, p: 2, bgcolor: "background.paper", height: "100%" }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom color="primary.main">
        Filters
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {/* Department */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Department</InputLabel>
        <Select
          value={filters.department}
          onChange={(e) => handleFilterChange("department", e.target.value)}
        >
          <MenuItem value="">All Departments</MenuItem>
          {allDepartments?.map((dept) => (
            <MenuItem key={dept.department_id} value={dept.dept_name}>
              {dept.dept_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Fees */}
      <Typography variant="subtitle1" gutterBottom color="text.primary">
        Consultation Fees
      </Typography>
      <Slider
        value={[filters.minFees, filters.maxFees]}
        onChange={(_, newValue) => {
          handleFilterChange("minFees", (newValue as number[])[0]);
          handleFilterChange("maxFees", (newValue as number[])[1]);
        }}
        valueLabelDisplay="auto"
        valueLabelFormat={(value) => `₹${value}`}
        min={0}
        max={5000}
        sx={{ mb: 3, color: "primary.main" }}
      />
      <Box display="flex" justifyContent="space-between" mb={3}>
        <Typography variant="body2">₹{filters.minFees}</Typography>
        <Typography variant="body2">₹{filters.maxFees}</Typography>
      </Box>

      {/* Rating */}
      <Typography variant="subtitle1" gutterBottom color="text.primary">
        Minimum Rating
      </Typography>
      <Box mb={3}>
        <Rating
          value={filters.minRating}
          onChange={(_, newValue) =>
            handleFilterChange("minRating", newValue || 0)
          }
          precision={0.5}
          sx={{ color: "#f59e0b" }}
        />
        <Typography variant="body2" color="text.secondary">
          {filters.minRating > 0 ? `${filters.minRating}+ stars` : "Any rating"}
        </Typography>
      </Box>

      {/* Days */}
      <Typography variant="subtitle1" gutterBottom color="text.primary">
        Available Days
      </Typography>
      <FormGroup>
        {DAYS_OPTIONS.map((day) => (
          <FormControlLabel
            key={day}
            control={
              <Checkbox
                checked={filters.selectedDays.includes(day)}
                onChange={() => toggleDaySelection(day)}
                sx={{
                  color: "primary.main",
                  "&.Mui-checked": { color: "primary.main" },
                }}
              />
            }
            label={<Typography variant="body2">{day}</Typography>}
          />
        ))}
      </FormGroup>
    </Box>
  );

  const retryDataFetch = () => {
    refetchDoctors();
    refetchDepartments();
  };

  if (doctorsError || departmentsError) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
        flexDirection="column"
        p={2}
      >
        <Typography color="error" variant="h6" gutterBottom>
          Error loading data. Please try again.
        </Typography>
        <Button variant="contained" onClick={retryDataFetch} sx={{ mt: 2 }}>
          Retry
        </Button>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Header />
      <AboutUsSection />
      <Box sx={{ bgcolor: "#f8f9fa", minHeight: "100vh" }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Search */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 3,
              bgcolor: "background.paper",
              borderRadius: 3,
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
            }}
          >
            <Box
              display="flex"
              flexDirection={isMobile ? "column" : "row"}
              gap={2}
              alignItems={isMobile ? "stretch" : "center"}
            >
              <TextField
                fullWidth
                placeholder="Search doctors or departments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "50px",
                    backgroundColor: "background.default",
                    "& fieldset": { borderColor: "#e5e7eb" },
                    "&:hover fieldset": { borderColor: "primary.main" },
                    "&.Mui-focused fieldset": {
                      borderColor: "primary.main",
                      borderWidth: 2,
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: search && (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setSearch("")} size="small">
                        <ClearIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                startIcon={<FilterListIcon />}
                onClick={() => setMobileFiltersOpen(true)}
                variant="outlined"
                sx={{
                  borderRadius: "50px",
                  px: 3,
                  borderColor: "#d1d5db",
                  "&:hover": {
                    bgcolor: "primary.light",
                    borderColor: "primary.main",
                    color: "white",
                  },
                }}
              >
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </Button>
            </Box>
          </Paper>

          <Box display="flex">
            {!isMobile && (
              <Box
                sx={{
                  width: 280,
                  flexShrink: 0,
                  mr: 3,
                  bgcolor: "background.paper",
                  borderRadius: 2,
                  border: "1px solid #e2e8f0",
                  overflow: "hidden",
                  height: "fit-content",
                }}
              >
                {filtersSidebar}
              </Box>
            )}

            <Drawer
              anchor="left"
              open={mobileFiltersOpen}
              onClose={() => setMobileFiltersOpen(false)}
              ModalProps={{ keepMounted: true }}
            >
              <Box sx={{ width: 280, bgcolor: "#f8f9fa", height: "100%" }}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  p={2}
                  bgcolor="background.paper"
                  borderBottom="1px solid #e2e8f0"
                >
                  <Typography variant="h6" color="text.primary">
                    Filters
                  </Typography>
                  <IconButton onClick={() => setMobileFiltersOpen(false)}>
                    <CloseIcon />
                  </IconButton>
                </Box>
                <Box sx={{ overflowY: "auto", height: "calc(100% - 64px)" }}>
                  {filtersSidebar}
                </Box>
              </Box>
            </Drawer>

            {/* Doctors */}
            <Box flexGrow={1}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="h6" fontWeight="bold">
                  {filteredDoctors.length} doctor(s) found
                  {search && ` for "${search}"`}
                </Typography>
              </Box>

              {activeFilterCount > 0 && (
                <Box
                  mb={2}
                  p={1.5}
                  bgcolor="background.paper"
                  borderRadius={1}
                  border="1px solid #e2e8f0"
                >
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Active filters:
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {filters.department && (
                      <Chip
                        variant="outlined"
                        label={`Department: ${filters.department}`}
                        onDelete={() => handleFilterChange("department", "")}
                        size="small"
                        sx={{
                          borderColor: "primary.main",
                          color: "primary.main",
                          fontWeight: 500,
                          "& .MuiChip-deleteIcon": { color: "primary.main" },
                        }}
                      />
                    )}
                    {(filters.minFees > 0 || filters.maxFees < 5000) && (
                      <Chip
                        variant="outlined"
                        icon={<MoneyIcon />}
                        label={`Fees: ₹${filters.minFees} - ₹${filters.maxFees}`}
                        onDelete={() => {
                          handleFilterChange("minFees", 0);
                          handleFilterChange("maxFees", 5000);
                        }}
                        size="small"
                      />
                    )}
                    {filters.selectedDays.length > 0 && (
                      <Chip
                        variant="outlined"
                        icon={<CalendarIcon />}
                        label={`Days: ${filters.selectedDays.length} selected`}
                        onDelete={() => handleFilterChange("selectedDays", [])}
                        size="small"
                      />
                    )}
                    {filters.minRating > 0 && (
                      <Chip
                        variant="outlined"
                        icon={<StarIcon />}
                        label={`Rating: ${filters.minRating}+`}
                        onDelete={() => handleFilterChange("minRating", 0)}
                        size="small"
                      />
                    )}
                  </Box>
                  <Button
                    onClick={clearAllFilters}
                    size="small"
                    sx={{
                      mt: 1,
                      textTransform: "none",
                      color: "error.main",
                      "&:hover": { bgcolor: alpha(theme.palette.error.main, 0.1) },
                    }}
                  >
                    Clear All
                  </Button>
                </Box>
              )}

              {paginatedDoctors.length === 0 ? (
                <Box textAlign="center" mt={5}>
                  <Typography variant="h6" gutterBottom>
                    No doctors found
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Try adjusting your search or filter criteria.
                  </Typography>
                </Box>
              ) : (
                <Box
                  display="grid"
                  gridTemplateColumns={
                    isSmallMobile ? "1fr" : isMobile ? "repeat(2, 1fr)" : "repeat(3, 1fr)"
                  }
                  gap={3}
                >
                  {paginatedDoctors.map((doctor) => (
                    <Card
                      key={doctor.$id}
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        border: "1px solid #e5e7eb",
                        transition: "transform 0.2s, box-shadow 0.2s",
                        "&:hover": {
                          transform: "translateY(-6px)",
                          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <CardContent>
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          gutterBottom
                          color="text.primary"
                        >
                          {doctor.doc_name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Age: {doctor.doc_age}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Department: {doctor.departmentName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Fees: ₹{doctor.fees}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Available: {doctor.availDays.join(", ")}
                        </Typography>
                        <Box display="flex" alignItems="center" mt={1}>
                          <Rating
                            value={doctor.rating}
                            readOnly
                            precision={0.5}
                            sx={{ color: "#f59e0b" }}
                          />
                          <Typography variant="body2" ml={1}>
                            {doctor.rating.toFixed(1)}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              )}

              {filteredDoctors.length > itemsPerPage && (
                <Box display="flex" justifyContent="center" mt={4}>
                  <Pagination
                    count={Math.ceil(filteredDoctors.length / itemsPerPage)}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    shape="rounded"
                    size={isMobile ? "small" : "medium"}
                  />
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </>
  );
};

export default DepartmentsPage;









