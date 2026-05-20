import 'dart:convert';

import 'package:http/http.dart'
    as http;

import '../config/api.dart';

import 'token_service.dart';

class AuthService {

  // =====================================
  // SEND OTP
  // =====================================

  static Future<Map<String, dynamic>>
      sendOtp(
    String mobileNumber,
  ) async {

    try {

      final response =
          await http.post(

        Uri.parse(
          "${ApiConfig.baseUrl}/auth/send-otp",
        ),

        headers: {

          "Content-Type":
              "application/json",
        },

        body: jsonEncode({

          "mobileNumber":
              mobileNumber.trim(),
        }),
      );

      final data =
          jsonDecode(response.body);

      // =================================
      // SUCCESS
      // =================================

      if (response.statusCode == 200) {

        return {

          "success": true,

          "message":
              data["msg"],

          "otp":
              data["otp"],

          "data": data,
        };
      }

      // =================================
      // FAILED
      // =================================

      return {

        "success": false,

        "message":
            data["msg"] ??
            "OTP send failed",
      };

    } catch (e) {

      return {

        "success": false,

        "message":
            e.toString(),
      };
    }
  }


  // =====================================
  // VERIFY OTP
  // =====================================

  static Future<Map<String, dynamic>>
      verifyOtp({

    required String mobile,

    required String otp,

  }) async {

    try {

      final response =
          await http.post(

        Uri.parse(
          "${ApiConfig.baseUrl}/auth/verify-otp",
        ),

        headers: {

          "Content-Type":
              "application/json",
        },

        body: jsonEncode({

          "mobileNumber":
              mobile.trim(),

          "otp":
              otp.trim(),
        }),
      );

      final data =
          jsonDecode(response.body);

      // =================================
      // SUCCESS
      // =================================

      if (response.statusCode == 200) {

        // ===============================
        // SAVE TOKEN
        // ===============================

        if (data["token"] != null) {

          await TokenService.saveToken(
            data["token"],
          );
        }

        return {

          "success": true,

          "token":
              data["token"],

          "user":
              data["user"],

          "data": data,
        };
      }

      // =================================
      // FAILED
      // =================================

      return {

        "success": false,

        "message":
            data["msg"] ??
            "OTP verification failed",
      };

    } catch (e) {

      return {

        "success": false,

        "message":
            e.toString(),
      };
    }
  }


  // =====================================
  // GET CURRENT USER
  // =====================================

  static Future<Map<String, dynamic>>
      getMe() async {

    try {

      final token =
          await TokenService.getToken();

      if (token == null) {

        return {

          "success": false,

          "message":
              "No token found",
        };
      }

      final response =
          await http.get(

        Uri.parse(
          "${ApiConfig.baseUrl}/auth/me",
        ),

        headers: {

          "Authorization":
              token,
        },
      );

      final data =
          jsonDecode(response.body);

      if (response.statusCode == 200) {

        return {

          "success": true,

          "user":
              data["user"],
        };
      }

      return {

        "success": false,

        "message":
            data["msg"],
      };

    } catch (e) {

      return {

        "success": false,

        "message":
            e.toString(),
      };
    }
  }


  // =====================================
  // LOGOUT
  // =====================================

  static Future<void> logout()
      async {

    await TokenService.clearToken();
  }


  // =====================================
  // CHECK LOGIN
  // =====================================

  static Future<bool>
      isLoggedIn() async {

    final token =
        await TokenService.getToken();

    return token != null;
  }
}