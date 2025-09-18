import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Card,
    Paper,
    Alert,
    useTheme,
    useMediaQuery,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    SelectChangeEvent
} from '@mui/material';
import {
    Phone,
    Email,
    LocationOn,
    AccessTime,
    LocalHospital,
    PersonAdd,
    Send,
    CheckCircle
} from '@mui/icons-material';
import Header from '@/layout/header/header';
import Footer from '@/layout/footer/footer';

// About Us Component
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
                backgroundImage: `url('/images/contact.avif')`,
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
                    bgcolor: "rgba(0,0,0,0.55)",
                    zIndex: 1,
                },
            }}
        >
            <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
                <Typography
                    variant="h1"
                    component="h1"
                    sx={{
                        fontSize: isMobile ? "2.5rem" : isTablet ? "3rem" : "4.2rem",
                        fontWeight: 700,
                        mb: 1,
                        color: " #12ecb6ff "
                    }}
                >
                    Contact Us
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
                    Freely make contact with us whenever in need or help, our patients are first in priority of us, we are always 24/7 available to our patients
                </Typography>
            </Container>
        </Box>
    );
};

const ContactUsPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: '',
        ratings: ''
    });

    const [submitted, setSubmitted] = useState(false);

    // Updated handleInputChange
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
    ) => {
        const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement | { name: string; value: string };
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Updated handleSubmit type
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                inquiryType: '',
                ratings: ''
            });
        }, 3000);
    };

    const contactInfo = [
        { icon: <Phone />, title: 'Phone', content: '+1 (555) 123-4567', subtitle: 'Mon-Fri 8:00 AM - 6:00 PM' },
        { icon: <Email />, title: 'Email', content: 'contact@doccurehelp.com', subtitle: 'We respond within 24 hours' },
        { icon: <LocationOn />, title: 'Address', content: '123 Medical Center Drive', subtitle: 'Healthcare City, HC 12345' },
        { icon: <AccessTime />, title: 'Emergency', content: '24/7 Emergency Line' }
    ];

    const inquiryTypes = [
        'General Inquiry',
        'Appointment Request',
        'Medical Records',
        'Insurance Questions',
        'Billing Support',
        'Prescription Refill',
        'Test Results',
        'Feedback/Complaints'
    ];

    return (
        <>
            <Header />
            <AboutUsSection />

            <Box
                sx={{
                    minHeight: '100vh',
                    background: 'linear-gradient(135deg, #fafbfdff 0%, #e5eeecff 100%)',
                    pt: { xs: 3, sm: 4, md: 6 },
                    px: { xs: 3, sm: 4 },
                    pb: { xs: 6, sm: 8, md: 10 }
                }}
            >
                <Container maxWidth="lg">
                    {/* Header Section */}
                    <Box textAlign="center" mb={{ xs: 4, md: 6 }}>
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                mb: 2,
                                p: { xs: 1.5, sm: 2 },
                                backgroundColor: 'white',
                                borderRadius: '50px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                            }}
                        >
                            <LocalHospital sx={{ fontSize: { xs: 30, sm: 36, md: 40 }, color: '#14baecff', mr: 1 }} />
                            <Typography
                                variant={isMobile ? "h5" : "h4"}
                                component="h1"
                                sx={{
                                    fontWeight: 700,
                                    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                                    background: "linear-gradient(90deg, #16325cff 0%, #0ae9cbff 40%, #073d31ff 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Contact Our Healthcare Team
                            </Typography>
                        </Box>

                        <Typography
                            variant="body1"
                            color="black"
                            sx={{
                                maxWidth: 600,
                                mx: 'auto',
                                lineHeight: 1.6,
                                fontWeight: 500, 
                                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
                            }}
                        >
                            We&apos;re here to provide exceptional healthcare services and support.
                            Reach out to us for appointments, inquiries, or any assistance you need.
                        </Typography>
                    </Box>

                    {/* Main Flex Layout */}
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 2, sm: 3, md: 4 } }}>
                        
                        {/* Contact Info */}
                        <Box flex={{ xs: '1 1 100%', md: '0 0 40%' }}>
                            <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, background: 'linear-gradient(145deg, #faf8f8ff 0%, #f8fafc 100%)', border: '1px solid #e0e7ff' }}>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, background: "linear-gradient(90deg, #0c2c5eff 0%, #13ceb5ff 40%, #073d31ff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", mb: { xs: 2, sm: 3 }, display: 'flex', alignItems: 'center' }}>
                                    <PersonAdd sx={{ mr: 1 }} /> Get in Touch
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, sm: 2.5 } }}>
                                    {contactInfo.map((info, index) => (
                                        <Card key={index} sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 100%' }, p: { xs: 1.5, sm: 2 }, borderRadius: 2, backgroundColor: '#fafbfc', border: '1px solid #e3f2fd', transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 25px rgba(25,118,210,0.15)', borderColor: '#1976d2' } }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                                <Box sx={{ p: 1, borderRadius: '50%', backgroundColor: '#e3f2fd', color: '#1976d2', mr: 2 }}>
                                                    {info.icon}
                                                </Box>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#1976d2' }}>{info.title}</Typography>
                                            </Box>
                                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>{info.content}</Typography>
                                            <Typography variant="caption" color="text.secondary">{info.subtitle}</Typography>
                                        </Card>
                                    ))}
                                </Box>

                                {/* Office Hours */}
                                <Box mt={{ xs: 3, sm: 4 }}>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: '#1976d2' }}>Office Hours</Typography>
                                    <Box sx={{ pl: 1 }}>
                                        <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Mon-Fri:</strong> 8:00 AM - 6:00 PM</Typography>
                                        <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Saturday:</strong> 9:00 AM - 6:00 PM</Typography>
                                        <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Sunday:</strong> Emergency Only</Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        </Box>

                        {/* Contact Form */}
                        <Box flex={{ xs: '1 1 100%', md: '0 0 60%' }}>
                            <Paper elevation={3} sx={{ p: { xs: 2.5, sm: 3.5, md: 4 }, borderRadius: 3, background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)', border: '1px solid #e0e7ff' }}>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, background: "linear-gradient(90deg, #0e346dff 0%, #0eceb4ff 40%, #073d31ff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", mb: { xs: 2, sm: 3 }, display: 'flex', alignItems: 'center' }}>
                                    <Send sx={{ mr: 1 }} /> Send us a Message
                                </Typography>

                                {submitted && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} icon={<CheckCircle />}>Thank you! Your message has been sent successfully.</Alert>}

                                <Box component="form" onSubmit={handleSubmit} noValidate>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, sm: 3 } }}>
                                        <TextField fullWidth name="firstName" label="First Name" value={formData.firstName} onChange={handleInputChange} required />
                                        <TextField fullWidth name="lastName" label="Last Name" value={formData.lastName} onChange={handleInputChange} required />
                                        <TextField fullWidth name="email" label="Email" type="email" value={formData.email} onChange={handleInputChange} InputProps={{ startAdornment: (<InputAdornment position="start"><Email /></InputAdornment>) }} required />
                                        <TextField fullWidth name="phone" label="Phone" value={formData.phone} onChange={handleInputChange} InputProps={{ startAdornment: (<InputAdornment position="start"><Phone /></InputAdornment>) }} required />
                                        <FormControl fullWidth required>
                                            <InputLabel>Inquiry Type</InputLabel>
                                            <Select name="inquiryType" value={formData.inquiryType} onChange={handleInputChange}>
                                                {inquiryTypes.map(type => (<MenuItem key={type} value={type}>{type}</MenuItem>))}
                                            </Select>
                                        </FormControl>
                                        <TextField fullWidth name="subject" label="Subject" value={formData.subject} onChange={handleInputChange} required />
                                        <TextField fullWidth name="message" label="Message" multiline rows={4} value={formData.message} onChange={handleInputChange} required />
                                        <TextField fullWidth name="ratings" label="Ratings" value={formData.ratings} onChange={handleInputChange} />
                                    </Box>

                                    <Button type="submit" fullWidth variant="contained" size="large" startIcon={<Send />} sx={{ mt: { xs: 2.5, sm: 3 }, py: 1.3, fontSize: { xs: '1rem', sm: '1.05rem' } }} disabled={submitted}>
                                        {submitted ? 'Message Sent!' : 'Send Message'}
                                    </Button>
                                </Box>
                            </Paper>
                        </Box>
                    </Box>

                    {/* Bottom Notice */}
                    <Box mt={{ xs: 4, sm: 6 }} textAlign="center">
                        <Card sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#e3f2fd', border: '2px solid #1976d2', borderRadius: 3 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#1976d2', mb: 1 }}>🔒 Your Privacy is Protected</Typography>
                            <Typography variant="body2" color="text.secondary">All communications are secure and HIPAA compliant.</Typography>
                        </Card>
                    </Box>
                </Container>
            </Box>

            <Footer />
        </>
    );
};

export default ContactUsPage;
