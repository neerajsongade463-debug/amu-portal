// server.js

const express = require('express');
const path = require('path');
const cors = require('cors'); // Import the CORS middleware

const app = express();
const PORT = process.env.PORT || 3000;

// =======================================================
//   MIDDLEWARE
// =======================================================
// Enable CORS for all routes to allow cross-origin requests
app.use(cors()); 
// Serve static files like HTML, CSS from the 'public' directory
app.use(express.static('public'));
// Parse incoming JSON requests, needed for future POST/PUT requests
app.use(express.json());


// =======================================================
//   HTML SERVING ROUTES
// =======================================================
// A catch-all route to send the main page if no other static file is found
app.get('/', (req, res) => {
  // Corrected the filename to index.html
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// =======================================================
//   API ROUTES FOR MAIN PAGE (index.html)
// =======================================================
app.get('/api/amu-data', (req, res) => {
  const areaData = {
    labels: ['Metropolis', 'Central City', 'Gotham', 'Star City', 'Smallville', 'Riverdale'],
    datasets: [{
      label: 'AMU Usage Index',
      data: [85, 78, 92, 65, 42, 38], // Sample data
      backgroundColor: [
        'rgba(231, 76, 60, 0.7)',  // High
        'rgba(243, 156, 18, 0.7)', // Medium
        'rgba(231, 76, 60, 0.7)',  // High
        'rgba(243, 156, 18, 0.7)', // Medium
        'rgba(46, 204, 113, 0.7)', // Low
        'rgba(46, 204, 113, 0.7)'  // Low
      ],
      borderWidth: 1
    }]
  };
  res.json(areaData); // Send data as a JSON response
});


// =======================================================
//   API ROUTES FOR ADMIN DASHBOARD (admin.html)
// =======================================================

// 1. Endpoint for the main AMU Dashboard Chart
app.get('/api/admin/dashboard-data', (req, res) => {
    // This can be the same data or a more detailed version for admins
    const adminChartData = {
        labels: ['Metropolis', 'Central City', 'Gotham', 'Star City', 'Smallville', 'Riverdale'],
        datasets: [{
            label: 'AMU Usage Index',
            data: [85, 78, 92, 65, 42, 38],
            backgroundColor: [
                'rgba(231, 76, 60, 0.7)', 'rgba(243, 156, 18, 0.7)',
                'rgba(231, 76, 60, 0.7)', 'rgba(243, 156, 18, 0.7)',
                'rgba(46, 204, 113, 0.7)', 'rgba(46, 204, 113, 0.7)'
            ],
            borderWidth: 1
        }]
    };
    res.json(adminChartData);
});

// 2. Endpoint to get the list of High AMU Areas
app.get('/api/admin/high-usage-areas', (req, res) => {
    // The frontend expects an 'id' for making further API calls
    const highUsageCities = [
        { id: 'metropolis', name: 'Metropolis' },
        { id: 'central-city', name: 'Central City' },
        { id: 'gotham', name: 'Gotham' },
        { id: 'star-city', name: 'Star City' }
    ];
    res.json(highUsageCities);
});

// 3. Endpoint to get the list of Low AMU Areas
app.get('/api/admin/low-usage-areas', (req, res) => {
    const lowUsageCities = [
        { id: 'smallville', name: 'Smallville' },
        { id: 'riverdale', name: 'Riverdale' }
    ];
    res.json(lowUsageCities);
});

// 4. Endpoint to get professionals for a SPECIFIC city using a route parameter
app.get('/api/admin/professionals/:cityId', (req, res) => {
    const cityId = req.params.cityId;
    const allProfessionals = {
        'metropolis': [
            { name: 'Dr. John Smith', title: 'Veterinarian', contact: '555-1234' },
            { name: 'PharmaPlus', title: 'Pharmacy', contact: '555-1235' }
        ],
        'central-city': [
            { name: 'Dr. Barry Allen', title: 'Veterinarian', contact: '555-2345' }
        ],
        'gotham': [
            { name: 'Dr. Leslie Thompkins', title: 'Veterinarian', contact: '555-4567' }
        ],
         'star-city': [
            { name: 'Dr. Dinah Lance', title: 'Veterinarian', contact: '555-5678' }
        ],
        'smallville': [
            { name: 'Dr. Emily Davis', title: 'Veterinarian', contact: '555-3456' },
            { name: 'Kent Farmacy', title: 'Pharmacy', contact: '555-3457' }
        ],
        'riverdale': [
            { name: 'Dr. Alan Mayberry', title: 'Veterinarian', contact: '555-8901' }
        ]
    };

    // Find the professionals for the requested city ID, or return an empty array if not found
    const professionalsForCity = allProfessionals[cityId] || []; 
    res.json(professionalsForCity);
});


// 5. Endpoint for Medicine Comparison Data
app.get('/api/admin/compare-medicines', (req, res) => {
    // In a real app, you might use req.query.med1 and req.query.med2 to fetch from a database
    const comparisonData = {
        labels: ['AMU Ratio', 'Effectiveness', 'Cost', 'Side Effects'],
        datasets: [
            { label: 'Antibiotic A', data: [65, 80, 70, 30], backgroundColor: 'rgba(52, 152, 219, 0.5)' },
            { label: 'Antibiotic B', data: [45, 75, 85, 25], backgroundColor: 'rgba(46, 204, 113, 0.5)' }
        ]
    };
    res.json(comparisonData);
});


// =======================================================
//   START THE SERVER
// =======================================================
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
