import React from 'react';
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
  Avatar,
  Rating,
  Stack,
  Button,
  Paper,
  Divider,
  Grid
} from '@mui/material';
import Image from 'next/image';
import { Star } from '@mui/icons-material';

export default function HeroSection() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const isXs = useMediaQuery(theme.breakpoints.down(400)); // Extra small screens (≤400px)

  return (
    <Paper
      component="section"
      elevation={0}
      sx={{
        background: theme.palette.mode === 'light'
          ? 'linear-gradient(135deg, #E6F0FA 0%, #F8FAFD 100%)'
          : 'linear-gradient(135deg, #121212 0%, #1E1E1E 100%)',
        py: { xs: 3, md: 6 },
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: -100,
          right: -100,
          width: { xs: 300, sm: 400, md: 600 },
          height: { xs: 300, sm: 400, md: 600 },
          borderRadius: '50%',
          background: theme.palette.primary.light,
          opacity: 0.2,
        },
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column-reverse', md: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 3, md: 8 },
            position: 'relative',
            zIndex: 1,
            mx: 'auto',
            maxWidth: { md: 1200 },
          }}
        >
          {/* Text Content */}
          <Box sx={{ flex: 1, maxWidth: { md: 600 }, px: { xs: 0, md: 2 } }}>
            <Typography
              variant="overline"
              component="span"
              sx={{
                fontWeight: 'bold',
                fontSize: { xs: '12px', sm: '14px' },
                letterSpacing: '1px',
                mb: 1,
                display: 'inline-block',
                background: theme.palette.mode === 'light'
                  ? 'linear-gradient(90deg, rgba(11, 95, 255, 0.08) 0%, rgba(15, 219, 158, 0.08) 100%)'
                  : 'linear-gradient(90deg, rgba(11, 95, 255, 0.15) 0%, rgba(11, 95, 255, 0.2) 100%)',
                color: theme.palette.mode === 'light' ? '#0a5f5a' : '#4fd1c5',
                px: 2,
                py: 0.6,
                borderRadius: '6px',
                transition: 'all 0.2s ease',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '30%',
                  height: '2px',
                  background: theme.palette.primary.main,
                  opacity: 0.5,
                  transition: 'all 0.3s ease',
                },
                '&:hover::before': {
                  width: '70%',
                  opacity: 0.8,
                },
              }}
            >
              India's No.1 Trusted Site
            </Typography>

            <Typography
              component="h1"
              variant={isMdUp ? 'h3' : isXs ? 'h5' : 'h4'}
              sx={{
                fontWeight: 'bold',
                lineHeight: 1.2,
                mb: 1,
                mt: 0.5,
                color: theme.palette.text.primary,
                '& span': {
                  color: 'primary.main',
                  display: 'inline-block',
                },
              }}
            >
              <span>Know Your Health,</span><br />
              Consult Our Trusted Doctors
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: 'text.secondary',
                maxWidth: 500,
                fontSize: isMdUp ? '1.1rem' : isXs ? '0.875rem' : '1rem',
                lineHeight: 1.6,
              }}
            >
              Access expert physicians and surgeons, advanced tech, top-quality facilities, and thorough monitoring—all right here.
            </Typography>

            {/* Ratings Section */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 2, sm: 3 }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              sx={{ mb: 3 }}
            >
              <Stack direction="row" spacing={-1}>
                {[1, 2, 3].map((item) => (
                  <Avatar
                    key={item}
                    alt={`Patient ${item}`}
                    src={`/images/avatar-${item}.jpg`}
                    sx={{
                      border: '2px solid white',
                      width: { xs: 32, sm: 40 },
                      height: { xs: 32, sm: 40 },
                      '&:nth-of-type(n+2)': { ml: -1.5 },
                    }}
                  />
                ))}
                <Avatar
                  sx={{
                    bgcolor: 'secondary.main',
                    color: 'white',
                    width: { xs: 32, sm: 40 },
                    height: { xs: 32, sm: 40 },
                    fontSize: '0.75rem',
                    ml: -1.5,
                    border: '2px solid white',
                  }}
                >
                  +12
                </Avatar>
              </Stack>
              <Box>
                <Typography
                  variant="body1"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                >
                  5K+ Successful Appointments
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Rating
                    value={5}
                    readOnly
                    precision={0.5}
                    size={isSmUp ? 'medium' : 'small'}
                    sx={{
                      '& .MuiRating-iconFilled': { color: '#FFD700' },
                      '& .MuiRating-iconHover': { color: '#FFC107' },
                    }}
                    icon={<Star fontSize="inherit" />}
                    emptyIcon={<Star fontSize="inherit" />}
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                  >
                    5.0 (1.2K Reviews)
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            
            <Box sx={{ width: '100%', maxWidth: 600, mx: 'auto' }}>
              {/* Title stays outside */}
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{
                  mb: 1,
                  color: 'black',
                  textAlign: { xs: 'center', sm: 'left' },
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                }}
              >
                Emergency Contact
              </Typography>

              {/* Numbers inside pill */}
              <Paper
                elevation={3}
                sx={{
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: 7,
                  background: 'linear-gradient(135deg, #6ee5f5ff 0%, #339ce2ff 100%)',
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'translateY(-2px)' },
                }}
              >
                <Grid
                  container
                  spacing={{ xs: 2, sm: 3 }}
                  alignItems="center"
                  justifyContent="center"
                >
                  {/* Contact 108 */}
                  <Grid size={{ xs: 12, sm: "auto" }}>
                    <Box display="flex" alignItems="center" gap={1} justifyContent="center">
                      <Avatar
                        sx={{
                          bgcolor: 'white',
                          color: '#1a1eff',
                          width: { xs: 30, sm: 36 },
                          height: { xs: 30, sm: 36 },
                        }}
                      >
                        <Typography variant="caption" fontWeight="bold">
                          108
                        </Typography>
                      </Avatar>
                      <Button
                        component="a"
                        href="tel:108"
                        variant="text"
                        sx={{
                          color: 'black',
                          fontWeight: 'bold',
                          fontSize: { xs: '0.75rem', sm: '0.9rem' },
                          textTransform: 'uppercase',
                          '&:hover': { backgroundColor: 'transparent' },
                        }}
                      >
                        Call
                      </Button>
                    </Box>
                  </Grid>

                  {/* Divider */}
                  <Grid size={{ xs: 12, sm: "auto" }}>
                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        backgroundColor: 'rgba(255,255,255,0.4)',
                      }}
                    />
                    <Divider
                      orientation="horizontal"
                      sx={{
                        display: { xs: 'block', sm: 'none' },
                        backgroundColor: 'rgba(255,255,255,0.4)',
                      }}
                    />
                  </Grid>

                  {/* Contact 102 */}
                  <Grid size={{ xs: 12, sm: "auto" }}>
                    <Box display="flex" alignItems="center" gap={1} justifyContent="center">
                      <Avatar
                        sx={{
                          bgcolor: 'white',
                          color: '#1a3cff',
                          width: { xs: 30, sm: 36 },
                          height: { xs: 30, sm: 36 },
                        }}
                      >
                        <Typography variant="caption" fontWeight="bold">
                          102
                        </Typography>
                      </Avatar>
                      <Button
                        component="a"
                        href="tel:102"
                        variant="text"
                        sx={{
                          color: 'black',
                          fontWeight: 'bold',
                          fontSize: { xs: '0.75rem', sm: '0.9rem' },
                          textTransform: 'uppercase',
                          '&:hover': { backgroundColor: 'transparent' },
                        }}
                      >
                        Ambulance Call
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Box>

          </Box>

          {/* Doctor Image */}
          <Box
            sx={{
              width: { xs: '100%', sm: 400, md: 500 },
              height: { xs: 280, sm: 450, md: 550 },
              position: 'relative',
              flexShrink: 0,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                backgroundColor: 'primary.main',
                opacity: 0.1,
                zIndex: -1,
              },
            }}
          >
            <Image
              src="/images/doctor-banner.png"
              alt="Trusted doctor with stethoscope"
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
              sizes="(max-width: 320px) 280px, (max-width: 600px) 100vw, (max-width: 900px) 50vw, 500px"
              priority
            />
          </Box>
        </Box>
      </Container>
    </Paper>
  );
}
