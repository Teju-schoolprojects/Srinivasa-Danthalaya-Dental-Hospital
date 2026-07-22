const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve the workspace root screenshots and video from a specific static mount
// this allows public/index.html to reference images via /media/Screenshot...
app.use('/media', express.static(__dirname));

// Appointment booking endpoint
app.post('/api/book-appointment', (req, res) => {
  const { name, phone, email, date, time, service, doctor, message } = req.body;
  
  if (!name || !phone || !date || !time) {
    return res.status(400).json({ 
      success: false, 
      message: 'Name, Phone, Date, and Time are required fields.' 
    });
  }

  console.log('--- New Appointment Booked ---');
  console.log(`Patient Name: ${name}`);
  console.log(`Phone: ${phone}`);
  console.log(`Email: ${email || 'N/A'}`);
  console.log(`Preferred Date: ${date}`);
  console.log(`Preferred Time: ${time}`);
  console.log(`Service: ${service || 'General Consultation'}`);
  console.log(`Doctor: ${doctor || 'Any Doctor'}`);
  console.log(`Message: ${message || 'None'}`);
  console.log('------------------------------');

  res.status(200).json({
    success: true,
    message: `Thank you, ${name}! Your appointment request has been received. We will contact you at ${phone} to confirm.`
  });
});

// Fallback all non-API routing to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
