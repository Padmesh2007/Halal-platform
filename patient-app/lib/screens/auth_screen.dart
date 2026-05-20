import 'package:flutter/material.dart';

import 'package:flutter_animate/flutter_animate.dart';

import '../theme.dart';

import '../services/auth_service.dart';

import '../services/session_service.dart';

import '../services/socket_service.dart';

class AuthScreen extends StatefulWidget {

  const AuthScreen({super.key});

  @override
  State<AuthScreen> createState() =>
      _AuthScreenState();
}

class _AuthScreenState
    extends State<AuthScreen> {

  // =====================================
  // CONTROLLERS
  // =====================================

  final TextEditingController
      mobileController =
          TextEditingController();

  final TextEditingController
      otpController =
          TextEditingController();

  // =====================================
  // STATES
  // =====================================

  bool isLoading = false;

  bool otpSent = false;

  bool obscureOtp = true;

  String devOtp = "";

  // =====================================
  // INIT
  // =====================================

  @override
  void initState() {

    super.initState();

    checkExistingLogin();
  }

  // =====================================
  // AUTO LOGIN
  // =====================================

  Future<void>
      checkExistingLogin() async {

    final loggedIn =
        await AuthService
            .isLoggedIn();

    if (loggedIn && mounted) {

      Navigator.pushReplacementNamed(
        context,
        "/home",
      );
    }
  }

  // =====================================
  // SEND OTP
  // =====================================

  Future<void> sendOtp() async {

    FocusScope.of(context).unfocus();

    final mobile =
        mobileController.text.trim();

    if (mobile.isEmpty) {

      showMessage(
        "Enter mobile number",
      );

      return;
    }

    if (mobile.length < 10) {

      showMessage(
        "Invalid mobile number",
      );

      return;
    }

    setState(() {

      isLoading = true;
    });

    final result =
        await AuthService.sendOtp(
      mobile,
    );

    setState(() {

      isLoading = false;
    });

    // =================================
    // SUCCESS
    // =================================

    if (result["success"]) {

      setState(() {

        otpSent = true;

        devOtp =
            result["otp"] ?? "";
      });

      showMessage(
        "OTP Sent Successfully",
      );

      // =================================
      // DEV ONLY OTP DISPLAY
      // =================================

      if (devOtp.isNotEmpty) {

        Future.delayed(

          const Duration(
            milliseconds: 500,
          ),

          () {

            if (!mounted) return;

            showDialog(

              context: context,

              builder: (_) {

                return AlertDialog(

                  title:
                      const Text(
                    "Development OTP",
                  ),

                  content:
                      Text(devOtp),

                  actions: [

                    TextButton(

                      onPressed: () {

                        Navigator.pop(
                            context);
                      },

                      child:
                          const Text(
                        "OK",
                      ),
                    )
                  ],
                );
              },
            );
          },
        );
      }

    } else {

      showMessage(

        result["message"] ??
            "OTP send failed",
      );
    }
  }

  // =====================================
  // VERIFY OTP
  // =====================================

  Future<void> verifyOtp() async {

    FocusScope.of(context).unfocus();

    final otp =
        otpController.text.trim();

    if (otp.isEmpty) {

      showMessage(
        "Enter OTP",
      );

      return;
    }

    setState(() {

      isLoading = true;
    });

    final result =
        await AuthService.verifyOtp(

      mobile:
          mobileController.text,

      otp: otp,
    );

    setState(() {

      isLoading = false;
    });

    // =================================
    // SUCCESS
    // =================================

    if (result["success"]) {

      final user =
          result["user"];

      // SAVE SESSION

      await SessionService
          .saveLogin(

        result["token"],
      );

      // SOCKET CONNECT

      if (user != null &&
          user["_id"] != null) {

        SocketService.connect(
          user["_id"],
        );
      }

      if (!mounted) return;

      Navigator.pushNamedAndRemoveUntil(

        context,

        "/home",

        (route) => false,
      );

    } else {

      showMessage(

        result["message"] ??
            "Invalid OTP",
      );
    }
  }

  // =====================================
  // MESSAGE
  // =====================================

  void showMessage(
      String message) {

    ScaffoldMessenger.of(context)
        .showSnackBar(

      SnackBar(

        content: Text(message),
      ),
    );
  }

  // =====================================
  // UI
  // =====================================

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
          Colors.white,

      appBar: AppBar(

        backgroundColor:
            Colors.white,

        elevation: 0,

        automaticallyImplyLeading:
            false,
      ),

      body: SafeArea(

        child: SingleChildScrollView(

          padding:
              const EdgeInsets.symmetric(
            horizontal: 32,
          ),

          child: Column(

            crossAxisAlignment:
                CrossAxisAlignment.start,

            children: [

              const SizedBox(
                  height: 40),

              // =========================
              // TITLE
              // =========================

              const Text(

                "Welcome Back",

                style: TextStyle(

                  fontSize: 32,

                  fontWeight:
                      FontWeight.bold,

                  color:
                      AppColors.primary,
                ),
              )
                  .animate()
                  .fadeIn()
                  .slideY(

                    begin: 0.2,

                    end: 0,
                  ),

              const SizedBox(
                  height: 8),

              const Text(

                "Secure OTP Authentication",

                style: TextStyle(

                  fontSize: 16,

                  color:
                      AppColors.textSecondary,
                ),
              )
                  .animate()
                  .fadeIn(
                    delay: 200.ms,
                  ),

              const SizedBox(
                  height: 48),

              // =========================
              // MOBILE
              // =========================

              buildMobileField(),

              // =========================
              // OTP FIELD
              // =========================

              if (otpSent)
                buildOtpField(),

              const SizedBox(
                  height: 32),

              // =========================
              // BUTTON
              // =========================

              buildActionButton(),

              const SizedBox(
                  height: 40),

              // =========================
              // FOOTER
              // =========================

              const Center(

                child: Text(

                  "MedTripz Secure Access",

                  style: TextStyle(

                    color:
                        AppColors
                            .textSecondary,

                    fontSize: 12,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  // =====================================
  // MOBILE FIELD
  // =====================================

  Widget buildMobileField() {

    return Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        const Text(

          "Mobile Number",

          style: TextStyle(

            fontWeight:
                FontWeight.bold,
          ),
        ),

        const SizedBox(height: 12),

        TextField(

          controller:
              mobileController,

          keyboardType:
              TextInputType.phone,

          enabled: !otpSent,

          decoration:
              InputDecoration(

            hintText:
                "9876543210",

            prefixIcon:
                const Icon(

              Icons.phone,

              color:
                  AppColors.primary,
            ),

            filled: true,

            fillColor:
                AppColors.primary
                    .withOpacity(0.05),

            border:
                OutlineInputBorder(

              borderRadius:
                  BorderRadius.circular(
                      16),

              borderSide:
                  BorderSide.none,
            ),
          ),
        ),
      ],
    );
  }

  // =====================================
  // OTP FIELD
  // =====================================

  Widget buildOtpField() {

    return Padding(

      padding:
          const EdgeInsets.only(
        top: 24,
      ),

      child: TextField(

        controller:
            otpController,

        keyboardType:
            TextInputType.number,

        obscureText:
            obscureOtp,

        decoration:
            InputDecoration(

          hintText:
              "Enter OTP",

          prefixIcon:
              const Icon(

            Icons.lock_outline,

            color:
                AppColors.primary,
          ),

          suffixIcon:
              IconButton(

            onPressed: () {

              setState(() {

                obscureOtp =
                    !obscureOtp;
              });
            },

            icon: Icon(

              obscureOtp

                  ? Icons.visibility

                  : Icons
                      .visibility_off,
            ),
          ),

          filled: true,

          fillColor:
              AppColors.primary
                  .withOpacity(0.05),

          border:
              OutlineInputBorder(

            borderRadius:
                BorderRadius.circular(
                    16),

            borderSide:
                BorderSide.none,
          ),
        ),
      ),
    );
  }

  // =====================================
  // BUTTON
  // =====================================

  Widget buildActionButton() {

    return SizedBox(

      width: double.infinity,

      height: 60,

      child: ElevatedButton(

        onPressed:

            isLoading

                ? null

                : otpSent

                    ? verifyOtp

                    : sendOtp,

        style:
            ElevatedButton.styleFrom(

          backgroundColor:
              AppColors.primary,

          shape:
              RoundedRectangleBorder(

            borderRadius:
                BorderRadius.circular(
                    18),
          ),
        ),

        child:

            isLoading

                ? const SizedBox(

                    height: 24,

                    width: 24,

                    child:
                        CircularProgressIndicator(

                      strokeWidth: 2,

                      color:
                          Colors.white,
                    ),
                  )

                : Text(

                    otpSent

                        ? "Verify OTP"

                        : "Get OTP",

                    style:
                        const TextStyle(

                      fontSize: 16,

                      fontWeight:
                          FontWeight.bold,
                    ),
                  ),
      ),
    );
  }
}