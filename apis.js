# Doctor Appointment Booking System APIs

## 1. Get Doctors by Specialty and City
Endpoint: GET /api/doctors/[speciality]/[city]
Description: Retrieve doctors based on specialty and city
Response:
{
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Ankit Sharma",
      "experience": "12+ Years Experience",
      "qualification": "MBBS, MS (General Surgery)",
      "contact": "+91 8196847089",
      "city": "Jaipur",
      "gender": "male",
      "cashlessAvailable": true,
      "distanceKm": 3.2,
      "rating": "4.8",
      "reviews": 120,
      "clinicAddress": "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018",
      "availableDates": ["2025-08-01", "2025-08-03", "2025-08-05"],
      "awards": ["Dr. B.C. Roy Award"],
      "topTreatments": [
        {
          "key": "piles",
          "title": "Piles Surgery",
          "description": "Surgical removal of piles",
          "icon": "/surgery/piles/piles.png"
        },
        {
          "key": "hernia",
          "title": "Hernia Surgery",
          "description": "Laparoscopic hernia repair",
          "icon": "/hernia.png"
        }
      ],
      "speciality": "Piles Surgery, Hernia Surgery,hernia"
    }
  ]
}

## 2. Get All Doctors
Endpoint: GET /api/doctors
Description: Retrieve all doctors
Response:
{
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Ankit Sharma",
      "experience": "12+ Years Experience",
      "qualification": "MBBS, MS (General Surgery)",
      "contact": "+91 8196847089",
      "city": "Jaipur",
      "gender": "male",
      "cashlessAvailable": true,
      "distanceKm": 3.2,
      "rating": "4.8",
      "reviews": 120,
      "clinicAddress": "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018",
      "availableDates": ["2025-08-01", "2025-08-03", "2025-08-05"],
      "awards": ["Dr. B.C. Roy Award"],
      "topTreatments": [
        {
          "key": "piles",
          "title": "Piles Surgery",
          "description": "Surgical removal of piles",
          "icon": "/surgery/piles/piles.png"
        }
      ],
      "speciality": "Piles Surgery"
    }
  ]
}

## 3. Get Doctor by ID
Endpoint: GET /api/doctor/[id]
Description: Retrieve a specific doctor by ID
Response:
{
  "id": 1,
  "name": "Dr. Ankit Sharma",
  "experience": "12+ Years Experience",
  "qualification": "MBBS, MS (General Surgery)",
  "contact": "+91 8196847089",
  "city": "Jaipur",
  "gender": "male",
  "cashlessAvailable": true,
  "distanceKm": 3.2,
  "rating": "4.8",
  "reviews": 120,
  "clinicAddress": "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018",
  "availableDates": ["2025-08-01", "2025-08-03", "2025-08-05"],
  "awards": ["Dr. B.C. Roy Award"],
  "topTreatments": [
    {
      "key": "piles",
      "title": "Piles Surgery",
      "description": "Surgical removal of piles",
      "icon": "/surgery/piles/piles.png"
    }
  ],
  "speciality": "Piles Surgery"
}

## 4. Search Doctors
Endpoint: GET /api/doctors/search?query=[searchTerm]&city=[city]
Description: Search doctors by name, specialty or city
Response:
{
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Ankit Sharma",
      "experience": "12+ Years Experience",
      "qualification": "MBBS, MS (General Surgery)",
      "contact": "+91 8196847089",
      "city": "Jaipur",
      "gender": "male",
      "cashlessAvailable": true,
      "distanceKm": 3.2,
      "rating": "4.8",
      "reviews": 120,
      "clinicAddress": "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018",
      "availableDates": ["2025-08-01", "2025-08-03", "2025-08-05"],
      "awards": ["Dr. B.C. Roy Award"],
      "topTreatments": [
        {
          "key": "piles",
          "title": "Piles Surgery",
          "description": "Surgical removal of piles",
          "icon": "/surgery/piles/piles.png"
        }
      ],
      "speciality": "Piles Surgery"
    }
  ]
}

## 5. Get Available Dates for Doctor
Endpoint: GET /api/doctor/[id]/dates
Description: Retrieve available appointment dates for a specific doctor
Response:
{
  "availableDates": ["2025-08-01", "2025-08-03", "2025-08-05"]
}

## 6. Book Appointment
Endpoint: POST /api/appointment/book
Description: Book an appointment with a doctor
Request Body:
{
  "doctorId": 1,
  "patientName": "John Doe",
  "patientPhone": "+91 9876543210",
  "appointmentDate": "2025-08-01",
  "timeSlot": "10:00 AM"
}
Response:
{
  "appointmentId": "APT-20250801-001",
  "status": "confirmed",
  "doctorName": "Dr. Ankit Sharma",
  "appointmentDate": "2025-08-01",
  "timeSlot": "10:00 AM",
  "clinicAddress": "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018"
}

## 7. Get Cities
Endpoint: GET /api/cities
Description: Retrieve all cities with doctors
Response:
{
  "cities": [
    "Jaipur",
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Bangalore"
  ]
}

## 8. Get Specialties
Endpoint: GET /api/specialties
Description: Retrieve all doctor specialties
Response:
{
  "specialties": [
    "Piles Surgery",
    "Hernia Surgery",
    "Circumcision",
    "General Physician"
  ]
}