require("dotenv").config();

const express =
    require("express");

const cors =
    require("cors");

const http =
    require("http");

const { Server } =
    require("socket.io");


// =====================================
// DATABASE
// =====================================

const connectDB =
    require("./config/db");


// =====================================
// SEEDERS
// =====================================

const seedSuperAdmin =
    require(
      "./config/seedSuperAdmin"
    );


// =====================================
// ROUTES
// =====================================

const authRoutes =
    require(
      "./routes/authRoutes"
    );

const hospitalRoutes =
    require(
      "./routes/hospitalRoutes"
    );

const adminRoutes =
    require(
      "./routes/adminRoutes"
    );

const inquiryRoutes =
    require(
      "./routes/inquiryRoutes"
    );

const patientRoutes =
    require(
      "./routes/patientRoutes"
    );

const notificationRoutes =
    require(
      "./routes/notificationRoutes"
    );

const supportRoutes =
    require(
      "./routes/supportRoutes"
    );

const medicalRecordRoutes =
    require(
      "./routes/medicalRecordRoutes"
    );

const appointmentRoutes =
    require(
      "./routes/appointmentRoutes"
    );

const telemedicineRoutes =
    require(
      "./routes/telemedicineRoutes"
    );


// =====================================
// EXPRESS
// =====================================

const app =
    express();

const server =
    http.createServer(app);


// =====================================
// SOCKET.IO
// =====================================

const io =
    new Server(server, {

  cors: {

    origin: "*",

    methods: [

      "GET",

      "POST",

      "PUT",

      "PATCH",

      "DELETE",
    ],
  },
});


// =====================================
// GLOBAL SOCKET
// =====================================

global.io = io;


// =====================================
// SOCKET CONNECTION
// =====================================

io.on(

  "connection",

  (socket) => {

    console.log(
      "Client connected:",
      socket.id
    );

    // =================================
    // USER ROOM
    // =================================

    socket.on(

      "join",

      (userId) => {

        socket.join(
          userId
        );

        console.log(
          `User joined: ${userId}`
        );
      }
    );

    // =================================
    // CONSULTATION ROOM
    // =================================

    socket.on(

      "joinRoom",

      (roomId) => {

        socket.join(
          roomId
        );

        console.log(
          `Joined room: ${roomId}`
        );
      }
    );

    // =================================
    // DISCONNECT
    // =================================

    socket.on(

      "disconnect",

      () => {

        console.log(
          "Client disconnected"
        );
      }
    );
  }
);


// =====================================
// DATABASE CONNECT
// =====================================

connectDB();


// =====================================
// SUPER ADMIN SEED
// =====================================

seedSuperAdmin();


// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json());

app.use(

  express.urlencoded({

    extended: true,
  })
);


// =====================================
// API ROUTES
// =====================================

app.use(

  "/api/auth",

  authRoutes
);

app.use(

  "/api/hospital",

  hospitalRoutes
);

app.use(

  "/api/admin",

  adminRoutes
);

app.use(

  "/api/inquiry",

  inquiryRoutes
);

app.use(

  "/api/patient",

  patientRoutes
);

app.use(

  "/api/notifications",

  notificationRoutes
);

app.use(

  "/api/support",

  supportRoutes
);

app.use(

  "/api/medical-records",

  medicalRecordRoutes
);

app.use(

  "/api/appointments",

  appointmentRoutes
);

app.use(

  "/api/telemedicine",

  telemedicineRoutes
);


// =====================================
// HEALTH CHECK
// =====================================

app.get(

  "/",

  (req, res) => {

    res.json({

      success: true,

      msg:
        "MedTripz API Running",
    });
  }
);


// =====================================
// PORT
// =====================================

const PORT =
    process.env.PORT || 5000;

server.listen(

  PORT,

  "0.0.0.0",

  () => {

    console.log(

      `Server running on port ${PORT}`
    );
  }
);