// types/doctor.d.ts
interface Doctor {
    id: string;
    name: string;
    age: number;
    fees: number;
    availableDays: string[];
    departmentName: string;
}

interface Department {
    id: string;
    name: string;
    description?: string;
    doctors?: Doctor[];
}

export const departments: Department[] = [
    {
        id: 'dept_cardio',
        name: 'Cardiology',
        description: 'Heart and cardiovascular treatments',
        doctors: [
            {
                id: 'doc_c1',
                name: 'Dr. Sarah Smith',
                age: 42,
                fees: 600,
                availableDays: ['Monday', 'Wednesday', 'Friday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c2',
                name: 'Dr. Raj Patel',
                age: 38,
                fees: 550,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c3',
                name: 'Dr. Emily Wong',
                age: 45,
                fees: 650,
                availableDays: ['Monday', 'Thursday', 'Saturday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c4',
                name: 'Dr. Michael Chen',
                age: 39,
                fees: 620,
                availableDays: ['Saturday', 'Sunday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c5',
                name: 'Dr. Priya Sharma',
                age: 44,
                fees: 680,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c6',
                name: 'Dr. Javed Khan',
                age: 29,
                fees: 660,
                availableDays: ['Friday', 'Monday', 'Wednesday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c7',
                name: 'Dr. Joseph Dcruz',
                age: 34,
                fees: 660,
                availableDays: ['Saturday', 'Tuesday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c8',
                name: 'Dr. Sammer Rahman',
                age: 45,
                fees: 760,
                availableDays: ['Wednesday', 'Thursday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c9',
                name: 'Dr. Sneha Sharma',
                age: 42,
                fees: 900,
                availableDays: ['Tuesday', 'Sunday'],
                departmentName: 'Cardiology'
            },
            {
                id: 'doc_c10',
                name: 'Dr. Rahul Dutta',
                age: 36,
                fees: 860,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Cardiology'
            },
        ]
    },
    {
        id: 'dept_pedia',
        name: 'Pediatrics',
        description: 'Child healthcare specialists',
        doctors: [
            {
                id: 'doc_p1',
                name: 'Dr. Michael Johnson',
                age: 39,
                fees: 450,
                availableDays: ['Monday', 'Wednesday', 'Friday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p2',
                name: 'Dr. Aisha Khan',
                age: 35,
                fees: 480,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p3',
                name: 'Dr. Robert Brown',
                age: 47,
                fees: 500,
                availableDays: ['Tuesday', 'Thursday', 'Saturday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p4',
                name: 'Dr. Lisa Ray',
                age: 41,
                fees: 490,
                availableDays: ['Monday', 'Wednesday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p5',
                name: 'Dr. Olivia Martin',
                age: 36,
                fees: 470,
                availableDays: ['Monday', 'Tuesday', 'Friday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p1',
                name: 'Dr. Michael Johnson',
                age: 39,
                fees: 450,
                availableDays: ['Monday', 'Wednesday', 'Friday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p2',
                name: 'Dr. Aisha Khan',
                age: 35,
                fees: 480,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p3',
                name: 'Dr. Robert Brown',
                age: 47,
                fees: 500,
                availableDays: ['Tuesday', 'Thursday', 'Saturday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p4',
                name: 'Dr. Lisa Ray',
                age: 41,
                fees: 490,
                availableDays: ['Monday', 'Wednesday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p5',
                name: 'Dr. Olivia Martin',
                age: 36,
                fees: 470,
                availableDays: ['Monday', 'Tuesday', 'Friday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p6',
                name: 'Dr. Ethan Wilson',
                age: 44,
                fees: 510,
                availableDays: ['Wednesday', 'Thursday', 'Sunday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p7',
                name: 'Dr. Sophia Chen',
                age: 38,
                fees: 495,
                availableDays: ['Monday', 'Thursday', 'Saturday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p8',
                name: 'Dr. Noah Garcia',
                age: 42,
                fees: 520,
                availableDays: ['Tuesday', 'Friday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p9',
                name: 'Dr. Isabella Martinez',
                age: 37,
                fees: 475,
                availableDays: ['Wednesday', 'Saturday', 'Sunday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p10',
                name: 'Dr. Liam Thompson',
                age: 45,
                fees: 530,
                availableDays: ['Monday', 'Friday', 'Sunday'],
                departmentName: 'Pediatrics'
            },
            {
                id: 'doc_p11',
                name: 'Dr. Ava Robinson',
                age: 40,
                fees: 505,
                availableDays: ['Tuesday', 'Wednesday', 'Thursday'],
                departmentName: 'Pediatrics'
            }
        ]
    },
    {
        id: 'dept_neuro',
        name: 'Neurology',
        description: 'Nervous system disorder specialists',
        doctors: [
            {
                id: 'doc_n1',
                name: 'Dr. David Chen',
                age: 50,
                fees: 700,
                availableDays: ['Wednesday', 'Friday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n2',
                name: 'Dr. Priya Sharma',
                age: 44,
                fees: 680,
                availableDays: ['Monday', 'Thursday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n3',
                name: 'Dr. James Wilson',
                age: 43,
                fees: 720,
                availableDays: ['Tuesday', 'Thursday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n4',
                name: 'Dr. Emily Wong',
                age: 45,
                fees: 740,
                availableDays: ['Monday', 'Wednesday', 'Friday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n5',
                name: 'Dr. Sarah Smith',
                age: 42,
                fees: 1100,
                availableDays: ['Tuesday', 'Friday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n6',
                name: 'Dr. Arjun Patel',
                age: 48,
                fees: 995,
                availableDays: ['Tuesday', 'Wednesday', 'Saturday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n7',
                name: 'Dr. Ananya Reddy',
                age: 39,
                fees: 865,
                availableDays: ['Thursday', 'Sunday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n8',
                name: 'Dr. Vikram Singh',
                age: 51,
                fees: 1040,
                availableDays: ['Monday', 'Friday', 'Sunday'],
                departmentName: 'Neurology'
            },
            {
                id: 'doc_n9',
                name: 'Dr. Meera Iyer',
                age: 46,
                fees: 915,
                availableDays: ['Wednesday', 'Saturday'],
                departmentName: 'Neurology'
            }
        ]
    },
    {
        id: 'dept_ortho',
        name: 'Orthopedics',
        description: 'Bone and joint specialists',
        doctors: [
            {
                id: 'doc_o1',
                name: 'Dr. Robert Brown',
                age: 37,
                fees: 750,
                availableDays: ['Tuesday', 'Thursday', 'Saturday'],
                departmentName: 'Orthopedics'
            },
            {
                id: 'doc_o2',
                name: 'Dr. Lisa Ray',
                age: 31,
                fees: 720,
                availableDays: ['Monday', 'Wednesday'],
                departmentName: 'Orthopedics'
            },
            {
                id: 'doc_o3',
                name: 'Dr. Olivia Martin',
                age: 36,
                fees: 730,
                availableDays: ['Monday', 'Tuesday', 'Friday'],
                departmentName: 'Orthopedics'
            },
            {
                id: 'doc_o4',
                name: 'Dr. James Wilson',
                age: 29,
                fees: 740,
                availableDays: ['Wednesday', 'Thursday'],
                departmentName: 'Orthopedics'
            },
            {
                id: 'doc_o5',
                name: 'Dr. David Chen',
                age: 30,
                fees: 760,
                availableDays: ['Tuesday', 'Friday'],
                departmentName: 'Orthopedics'
            }
        ]
    },
    {
        id: 'dept_derma',
        name: 'Dermatology',
        description: 'Skin care specialists',
        doctors: [
            // Existing dermatologists...
            {
                id: 'doc_d1',
                name: 'Dr. Olivia Martin',
                age: 36,
                fees: 500,
                availableDays: ['Monday', 'Tuesday', 'Friday'],
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d2',
                name: 'Dr. James Wilson',
                age: 43,
                fees: 550,
                availableDays: ['Wednesday', 'Thursday'],
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d3',
                name: 'Dr. Priya Sharma',
                age: 44,
                fees: 520,
                availableDays: ['Monday', 'Wednesday'],
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d4',
                name: 'Dr. Michael Johnson',
                age: 39,
                fees: 530,
                availableDays: ['Tuesday', 'Friday'],
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d5',
                name: 'Dr. Sarah Smith',
                age: 42,
                fees: 540,
                availableDays: ['Thursday', 'Saturday'],
                departmentName: 'Dermatology'
            },
            // New unique dermatologists
            {
                id: 'doc_d6',
                name: 'Dr. Ethan Rodriguez',
                age: 47,  // New unique age
                fees: 560,
                availableDays: ['Tuesday', 'Thursday', 'Sunday'],  // New pattern
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d7',
                name: 'Dr. Aisha Khan',
                age: 51,  // New unique age
                fees: 580,
                availableDays: ['Monday', 'Wednesday', 'Saturday'],  // New pattern
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d8',
                name: 'Dr. Benjamin Lee',
                age: 38,  // New unique age
                fees: 570,
                availableDays: ['Friday', 'Sunday'],  // New pattern
                departmentName: 'Dermatology'
            },
            {
                id: 'doc_d9',
                name: 'Dr. Nandini Desai',
                age: 45,  // New unique age
                fees: 590,
                availableDays: ['Wednesday', 'Friday', 'Saturday'],  // New pattern
                departmentName: 'Dermatology'
            }
        ]
    },
    {
        id: 'dept_psych',
        name: 'Psychiatry',
        description: 'Mental health and behavioral specialists',
        doctors: [
            {
                id: 'doc_psy1',
                name: 'Dr. Ananya Deshpande',
                age: 41,
                fees: 650,
                availableDays: ['Monday', 'Thursday', 'Saturday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy2',
                name: 'Dr. Rohan Mehra',
                age: 38,
                fees: 700,
                availableDays: ['Tuesday', 'Friday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy3',
                name: 'Dr. Priyanka Chatterjee',
                age: 45,
                fees: 720,
                availableDays: ['Wednesday', 'Sunday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy4',
                name: 'Dr. Arjun Khanna',
                age: 50,
                fees: 800,
                availableDays: ['Monday', 'Wednesday', 'Friday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy5',
                name: 'Dr. Neha Srinivasan',
                age: 36,
                fees: 680,
                availableDays: ['Thursday', 'Saturday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy6',
                name: 'Dr. Vikram Joshi',
                age: 48,
                fees: 750,
                availableDays: ['Tuesday', 'Thursday', 'Sunday'],
                departmentName: 'Psychiatry'
            },
            {
                id: 'doc_psy7',
                name: 'Dr. Maya Reddy',
                age: 43,
                fees: 780,
                availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
                departmentName: 'Psychiatry'
            }
        ]
    },
    {
  id: 'dept_pulm',
  name: 'Pulmonary',
  description: 'Respiratory and lung health specialists',
  doctors: [
    {
      id: 'doc_pulm1',
      name: 'Dr. Aditya Verma',
      age: 27,
      fees: 850,
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm2',
      name: 'Dr. Nandini Kapoor',
      age: 37,
      fees: 820,
      availableDays: ['Tuesday', 'Thursday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm3',
      name: 'Dr. Rishi Malhotra',
      age: 33,
      fees: 900,
      availableDays: ['Wednesday', 'Saturday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm4',
      name: 'Dr. Sneha Iyer',
      age: 44,
      fees: 870,
      availableDays: ['Monday', 'Thursday', 'Sunday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm5',
      name: 'Dr. Karan Oberoi',
      age: 27,
      fees: 810,
      availableDays: ['Tuesday', 'Friday', 'Sunday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm6',
      name: 'Dr. Priyanka Banerjee',
      age: 29,
      fees: 880,
      availableDays: ['Monday', 'Wednesday', 'Saturday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm7',
      name: 'Dr. Arnav Reddy',
      age: 32,
      fees: 840,
      availableDays: ['Thursday', 'Friday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm8',
      name: 'Dr. Ishita Choudhary',
      age: 28,
      fees: 920,
      availableDays: ['Tuesday', 'Thursday', 'Saturday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm9',
      name: 'Dr. Vikram Bhatia',
      age: 36,
      fees: 860,
      availableDays: ['Monday', 'Friday', 'Sunday'],
      departmentName: 'Pulmonary'
    },
    {
      id: 'doc_pulm10',
      name: 'Dr. Anjali Srinivas',
      age: 40,
      fees: 830,
      availableDays: ['Wednesday', 'Thursday', 'Saturday'],
      departmentName: 'Pulmonary'
    }
  ]
},
{
  id: 'dept_uro',
  name: 'Urology',
  description: 'Urinary tract and male reproductive system specialists',
  doctors: [
    {
      id: 'doc_uro1',
      name: 'Dr. Rajiv Menon',
      age: 49,
      fees: 950,
      availableDays: ['Monday', 'Thursday', 'Saturday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro2',
      name: 'Dr. Emily Chen',
      age: 42,
      fees: 920,
      availableDays: ['Tuesday', 'Friday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro3',
      name: 'Dr. Arjun Patel',
      age: 51,
      fees: 980,
      availableDays: ['Wednesday', 'Sunday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro4',
      name: 'Dr. Michael Schmidt',
      age: 45,
      fees: 1000,
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro5',
      name: 'Dr. Priya Iyer',
      age: 38,
      fees: 890,
      availableDays: ['Thursday', 'Saturday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro6',
      name: 'Dr. David Kim',
      age: 53,
      fees: 1050,
      availableDays: ['Tuesday', 'Thursday', 'Sunday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro7',
      name: 'Dr. Ananya Reddy',
      age: 44,
      fees: 970,
      availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro8',
      name: 'Dr. Carlos Mendez',
      age: 47,
      fees: 990,
      availableDays: ['Tuesday', 'Friday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro9',
      name: 'Dr. Nisha Kapoor',
      age: 40,
      fees: 910,
      availableDays: ['Wednesday', 'Saturday', 'Sunday'],
      departmentName: 'Urology'
    },
    {
      id: 'doc_uro10',
      name: 'Dr. James Wilson',
      age: 55,
      fees: 1100,
      availableDays: ['Monday', 'Thursday'],
      departmentName: 'Urology'
    }
  ]
},
{
  id: 'dept_gmed',
  name: 'General Medicine',
  description: 'Primary care and comprehensive health management',
  doctors: [
    {
      id: 'doc_gm1',
      name: 'Dr. Aarav Sharma',
      age: 52,
      fees: 600,
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm2',
      name: 'Dr. Olivia Bennett',
      age: 38,
      fees: 550,
      availableDays: ['Tuesday', 'Thursday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm3',
      name: 'Dr. Vikram Joshi',
      age: 45,
      fees: 650,
      availableDays: ['Monday', 'Thursday', 'Saturday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm4',
      name: 'Dr. Sophia Chen',
      age: 41,
      fees: 580,
      availableDays: ['Wednesday', 'Friday', 'Sunday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm5',
      name: 'Dr. Rohan Malhotra',
      age: 49,
      fees: 700,
      availableDays: ['Tuesday', 'Saturday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm6',
      name: 'Dr. Emma Wilson',
      age: 36,
      fees: 520,
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm7',
      name: 'Dr. Arjun Kapoor',
      age: 54,
      fees: 720,
      availableDays: ['Thursday', 'Sunday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm8',
      name: 'Dr. Priya Reddy',
      age: 43,
      fees: 630,
      availableDays: ['Tuesday', 'Friday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm9',
      name: 'Dr. Ethan Carter',
      age: 39,
      fees: 570,
      availableDays: ['Monday', 'Thursday', 'Saturday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm10',
      name: 'Dr. Ananya Iyer',
      age: 47,
      fees: 680,
      availableDays: ['Wednesday', 'Friday', 'Sunday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm11',
      name: 'Dr. Lucas Fernandez',
      age: 51,
      fees: 710,
      availableDays: ['Tuesday', 'Thursday'],
      departmentName: 'General Medicine'
    },
    {
      id: 'doc_gm12',
      name: 'Dr. Nandini Patel',
      age: 42,
      fees: 620,
      availableDays: ['Monday', 'Wednesday', 'Saturday'],
      departmentName: 'General Medicine'
    },
  ]
}
];