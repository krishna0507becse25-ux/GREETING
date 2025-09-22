const express = require('express');
const app = express();
const port = 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// A simple data structure to hold greetings for different languages
const greetings = {
    en: "Hello!",
    es: "¡Hola!",
    fr: "Bonjour!",
    de: "Hallo!"
};

// API endpoint to get a greeting based on the language
app.get('/greeting', (req, res) => {
    // Get the language parameter from the URL query string
    const lang = req.query.lang;
    
    // Look up the greeting in the data structure
    const greeting = greetings[lang] || "Language not supported."; // Use a default message if the language isn't found
    
    // Send the greeting back as a JSON response
    res.json({ message: greeting });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});