import 'package:flutter/material.dart';

import 'theme.dart';

import 'screens/welcome_screen.dart';
import 'screens/home_dashboard.dart';
import 'screens/hospitals_list_screen.dart';
import 'screens/medical_assistance_form.dart';
import 'screens/profile_screen.dart';
import 'screens/about_us_screen.dart';
import 'screens/hospital_details_screen.dart';
import 'screens/auth_screen.dart';
import 'screens/onboarding_screen.dart';
import 'screens/notifications_screen.dart';
import 'screens/splash_screen.dart';
import 'screens/submit_inquiry_screen.dart';
import 'screens/patient_inquiry_tracking_screen.dart';
import 'screens/hospital_inquiry_dashboard.dart';

import 'services/socket_service.dart';
import 'services/session_service.dart';

void main() async {

  WidgetsFlutterBinding.ensureInitialized();

  // ===================================
  // AUTO SOCKET CONNECT
  // ===================================

  final token =
      await SessionService.getToken();

  final userId =
      await SessionService.getUserId();

  if (token != null && userId != null) {

    SocketService.connect(userId);
  }

  runApp(const MedTripzApp());
}

class MedTripzApp extends StatelessWidget {

  const MedTripzApp({super.key});

  @override
  Widget build(BuildContext context) {

    return MaterialApp(

      title: 'MedTripz',

      debugShowCheckedModeBanner: false,

      theme: AppTheme.light,

      initialRoute: '/splash',

      routes: {

        // =================================
        // SPLASH
        // =================================

        '/splash': (context) =>
            const SplashScreen(),

        // =================================
        // WELCOME
        // =================================

        '/': (context) =>
            const WelcomeScreen(),

        // =================================
        // ONBOARDING
        // =================================

        '/onboarding': (context) =>
            const OnboardingScreen(),

        // =================================
        // AUTH
        // =================================

        '/auth': (context) =>
            const AuthScreen(),

        // =================================
        // HOME
        // =================================

        '/home': (context) =>
            const MainNavigationShell(),

        // =================================
        // HOSPITAL DETAILS
        // =================================

        '/hospital-details': (context) =>
            const HospitalDetailsScreen(),

        // =================================
        // SUBMIT INQUIRY
        // =================================

        '/submit-inquiry': (context) =>
            const SubmitInquiryScreen(),

        // =================================
        // TRACKING
        // =================================

        '/patient-tracking': (context) =>
            const PatientInquiryTrackingScreen(),

        // =================================
        // HOSPITAL DASHBOARD
        // =================================

        '/hospital-inquiries': (context) =>
            const HospitalInquiryDashboard(),

        // =================================
        // NOTIFICATIONS
        // =================================

        '/notifications': (context) =>
            const NotificationsScreen(),

        // =================================
        // ABOUT
        // =================================

        '/about-us': (context) =>
            const AboutUsScreen(),
      },
    );
  }
}


// =======================================
// MAIN NAVIGATION
// =======================================

class MainNavigationShell
    extends StatefulWidget {

  final int initialIndex;

  const MainNavigationShell({

    super.key,

    this.initialIndex = 0,
  });

  @override
  State<MainNavigationShell>
      createState() =>
          _MainNavigationShellState();
}

class _MainNavigationShellState
    extends State<MainNavigationShell> {

  late int currentIndex;

  @override
  void initState() {

    super.initState();

    currentIndex =
        widget.initialIndex;
  }

  final List<Widget> pages = [

    const HomeDashboard(),

    const HospitalsListScreen(),

    const MedicalAssistanceForm(),

    const ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      body:
          pages[currentIndex],

      bottomNavigationBar:
          BottomNavigationBar(

        currentIndex:
            currentIndex,

        onTap: (index) {

          setState(() {

            currentIndex = index;
          });
        },

        type:
            BottomNavigationBarType.fixed,

        selectedItemColor:
            AppColors.primary,

        items: const [

          BottomNavigationBarItem(

            icon: Icon(Icons.home),

            label: "Home",
          ),

          BottomNavigationBarItem(

            icon: Icon(
              Icons.local_hospital,
            ),

            label: "Hospitals",
          ),

          BottomNavigationBarItem(

            icon: Icon(Icons.add_box),

            label: "Inquiry",
          ),

          BottomNavigationBarItem(

            icon: Icon(Icons.person),

            label: "Profile",
          ),
        ],
      ),
    );
  }
}