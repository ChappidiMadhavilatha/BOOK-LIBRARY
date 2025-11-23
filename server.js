const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from current directory
app.use(express.static(path.join(__dirname)));

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });

  // Handle real-time search query event
  socket.on('search-query', (query) => {
    console.log('Received search query:', query);

    // Here, for demo, just echo back a filtered list of book titles
    const books = [
      "The Great Gatsby",
      "1984",
      "To Kill a Mockingbird",
      "Pride and Prejudice",
      "Moby Dick",
      "The Catcher in the Rye",
      "The Hobbit",
      "Fahrenheit 451"
    ];

    const results = books.filter(book => 
      book.toLowerCase().includes(query.toLowerCase())
    );

    // Emit search results back to client
    socket.emit('search-results', results);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
