const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const mongoose = require("mongoose");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(
  session({ secret: "your_secret_key", resave: true, saveUninitialized: true })
);
app.use(passport.initialize());
app.use(passport.session());

// Database connection
mongoose.connect("mongodb://localhost:27017/tc_generator", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", function () {
  console.log("Connected to MongoDB");
});

// User schema
const userSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true },
  password: String,
  googleId: String,
});
const User = mongoose.model("User", userSchema);

// Student schema - registerNo as unique identifier
const studentSchema = new mongoose.Schema({
  studentName: String,
  registerNo: { type: String, unique: true, required: true },
  department: String,
  email: String,
  phoneNo: String,
  gender: String,
  dob: Date,
  bloodGroup: String,
  caste: String,
  religion: String,
  community: String,
  nationality: String,
  firstGraduate: String,
  aadharNo: String,
});

// Student model
const Student = mongoose.model("Student", studentSchema);

// Residential schema
const residentialSchema = new mongoose.Schema({
  doorNo: String,
  streetName: String,
  villageName: String,
  city: String,
  pinCode: String,
  state: String,
  country: String,
  registerNo: { type: String, required: true },
});

// Residential model
const Residential = mongoose.model("Residential", residentialSchema);

// Family Schema
const familySchema = new mongoose.Schema({
  fatherName: String,
  fatherOccupation: String,
  motherName: String,
  motherOccupation: String,
  guardianName: String,
  orphanCategory: String,
  mobileNumber: String,
  registerNo: { type: String, required: true },
});

// Family model
const Familyinfo = mongoose.model("Familyinfo", familySchema);

// Academic schema
const academicInfoSchema = new mongoose.Schema({
  academicYear: String,
  courseType: String,
  course: String,
  branch: String,
  admissionDate: Date,
  admissionNumber: String,
  registerNo: { type: String, required: true },
});

// Academic model
const AcademicInfo = mongoose.model("AcademicInfo", academicInfoSchema);

// CGPA schema
const cgpaSchema = new mongoose.Schema({
  semester1: Number,
  semester2: Number,
  semester3: Number,
  semester4: Number,
  semester5: Number,
  semester6: Number,
  semester7: Number,
  semester8: Number,
  overallCGPA: Number,
  marksPercentage: Number,
  registerNo: { type: String, required: true },
});

// CGPA model
const CgpaInfo = mongoose.model("CgpaInfo", cgpaSchema);

// Configure Passport for Google OAuth
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || "your_google_client_id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "your_google_client_secret",
      callbackURL: "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ googleId: profile.id });
        if (user) {
          return done(null, user);
        }
        user = await User.findOne({ email: profile.emails[0].value });
        if (user) {
          user.googleId = profile.id;
          await user.save();
          return done(null, user);
        }
        user = new User({
          username: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
        });
        await user.save();
        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "your_email@gmail.com",
    pass: process.env.EMAIL_PASS || "your_app_password",
  },
});

// Routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/home.html");
});

app.get("/signup", (req, res) => {
  res.sendFile(__dirname + "/public/sign up.html");
});

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });

    if (user) {
      return res.status(400).send("Email already exists");
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    res.redirect("/login.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

// Google OAuth routes
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login.html" }),
  (req, res) => {
    req.session.user = req.user;
    res.redirect("/general.html");
  }
);

app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });

    if (!user || user.password !== password) {
      return res.status(401).send("Invalid email or password");
    }

    req.session.user = user;
    res.redirect("/general.html");
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

function requireLogin(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect("/login.html");
}

app.get("/general.html", requireLogin, (req, res) => {
  res.sendFile(__dirname + "/public/General.html");
});

// Handle POST request for student information
app.post("/general_sign_up", async (req, res) => {
  const studentData = req.body;

  try {
    // Check if student with this register number already exists
    let student = await Student.findOne({ registerNo: studentData.registerNo });

    if (!student) {
      student = new Student(studentData);
      await student.save();
      console.log("Student Record Inserted Successfully");
    } else {
      // Update existing student
      await Student.updateOne({ registerNo: studentData.registerNo }, studentData);
      console.log("Student Record Updated Successfully");
    }

    // Store registerNo in session for use in subsequent forms
    req.session.registerNo = studentData.registerNo;

    return res.redirect("/residential.html");
  } catch (err) {
    console.error("Error saving student data to database:", err);
    return res.status(500).send("Error saving student data to database");
  }
});

// Handle POST request for residential information
app.post("/residential_sign_up", async (req, res) => {
  const residentialData = req.body;
  residentialData.registerNo = req.session.registerNo || residentialData.registerNo;

  try {
    let residential = await Residential.findOne({ registerNo: residentialData.registerNo });
    if (!residential) {
      residential = new Residential(residentialData);
      await residential.save();
      console.log("Residential Record Inserted Successfully");
    } else {
      await Residential.updateOne({ registerNo: residentialData.registerNo }, residentialData);
      console.log("Residential Record Updated Successfully");
    }
    return res.redirect("/familyinfo.html");
  } catch (err) {
    console.error("Error saving residential data to database:", err);
    return res.status(500).send("Error saving residential data to database");
  }
});

app.post("/familyinfo_sign_up", async (req, res) => {
  const familyData = req.body;
  familyData.registerNo = req.session.registerNo || familyData.registerNo;

  try {
    let familyinfo = await Familyinfo.findOne({ registerNo: familyData.registerNo });
    if (!familyinfo) {
      familyinfo = new Familyinfo(familyData);
      await familyinfo.save();
      console.log("Family Record Inserted Successfully");
    } else {
      await Familyinfo.updateOne({ registerNo: familyData.registerNo }, familyData);
      console.log("Family Record Updated Successfully");
    }
    return res.redirect("/academic-info.html");
  } catch (err) {
    console.error("Error saving family data to database:", err);
    return res.status(500).send("Error saving family data to database");
  }
});

app.post("/academicinfo_sign_up", async (req, res) => {
  const academicData = req.body;
  academicData.registerNo = req.session.registerNo || academicData.registerNo;

  try {
    let academicInfo = await AcademicInfo.findOne({ registerNo: academicData.registerNo });
    if (!academicInfo) {
      academicInfo = new AcademicInfo(academicData);
      await academicInfo.save();
      console.log("Academic Record Inserted Successfully");
    } else {
      await AcademicInfo.updateOne({ registerNo: academicData.registerNo }, academicData);
      console.log("Academic Record Updated Successfully");
    }
    return res.redirect("/cgpa-calculation.html");
  } catch (err) {
    console.error("Error saving academic data to database:", err);
    return res.status(500).send("Error saving academic data to database");
  }
});

app.post("/cgpainfo_sign_up", async (req, res) => {
  const cgpaData = req.body;
  cgpaData.registerNo = req.session.registerNo || cgpaData.registerNo;

  // Calculate overall CGPA and marks percentage
  const semesterGrades = [
    cgpaData.semester1,
    cgpaData.semester2,
    cgpaData.semester3,
    cgpaData.semester4,
    cgpaData.semester5,
    cgpaData.semester6,
    cgpaData.semester7,
    cgpaData.semester8,
  ].filter((val) => val !== undefined && val !== null && val !== "");

  if (semesterGrades.length === 0) {
    return res.status(400).send("At least one semester CGPA is required");
  }

  const totalCGPA =
    semesterGrades.reduce((acc, grade) => acc + parseFloat(grade), 0) /
    semesterGrades.length;
  const marksPercentage = (totalCGPA / 10) * 100;

  cgpaData.overallCGPA = parseFloat(totalCGPA.toFixed(2));
  cgpaData.marksPercentage = parseFloat(marksPercentage.toFixed(2));

  try {
    let cgpaInfo = await CgpaInfo.findOne({ registerNo: cgpaData.registerNo });
    if (!cgpaInfo) {
      cgpaInfo = new CgpaInfo(cgpaData);
      await cgpaInfo.save();
      console.log("CGPA Record Inserted Successfully");
    } else {
      await CgpaInfo.updateOne({ registerNo: cgpaData.registerNo }, cgpaData);
      console.log("CGPA Record Updated Successfully");
    }
    return res.redirect("/temp.html");
  } catch (err) {
    console.error("Error saving CGPA data to database:", err);
    return res.status(500).send("Error saving CGPA data to database");
  }
});

// Route to fetch student data by register number
app.get("/api/student/:registerNo", async (req, res) => {
  try {
    const registerNo = req.params.registerNo;
    const student = await Student.findOne({ registerNo: registerNo });
    const residential = await Residential.findOne({ registerNo: registerNo });
    const family = await Familyinfo.findOne({ registerNo: registerNo });
    const academic = await AcademicInfo.findOne({ registerNo: registerNo });
    const cgpa = await CgpaInfo.findOne({ registerNo: registerNo });

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json({
      student,
      residential,
      family,
      academic,
      cgpa,
    });
  } catch (err) {
    console.error("Error fetching student data:", err);
    res.status(500).json({ error: "Error fetching student data" });
  }
});

// Route to send email
app.post("/api/send-email", async (req, res) => {
  try {
    const { registerNo } = req.body;
    const student = await Student.findOne({ registerNo: registerNo });

    if (!student || !student.email) {
      return res.status(404).json({ error: "Student not found or email not available" });
    }

    const mailOptions = {
      from: process.env.EMAIL_USER || "your_email@gmail.com",
      to: student.email,
      subject: "Your Transfer Certificate (TC) is Ready for Pickup",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #007bff;">Transfer Certificate Ready</h2>
          <p>Dear ${student.studentName},</p>
          <p>I hope this email finds you well. We are pleased to inform you that your Transfer Certificate (TC) is now ready for pickup from the GCE's administrative office.</p>
          <p><strong>Register Number:</strong> ${student.registerNo}</p>
          <p>Please make sure to bring a valid ID for verification purposes when collecting your TC.</p>
          <p>If you have any questions or need further assistance, feel free to contact us.</p>
          <p>Best Regards,<br>GCE Administrative Office<br>Contact: +91 6369306199</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email sent successfully" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ error: "Error sending email" });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
