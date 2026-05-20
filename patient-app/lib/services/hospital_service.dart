import 'dart:convert';

import 'package:http/http.dart'
    as http;

import '../config/api.dart';

import 'session_service.dart';

class HospitalService {

  // =====================================
  // GET ALL HOSPITALS
  // =====================================

  static Future<Map<String, dynamic>>
      getHospitals() async {

    try {

      final token =
          await SessionService
              .getToken();

      final response =
          await http.get(

        Uri.parse(
          "${ApiConfig.baseUrl}/hospital",
        ),

        headers: {

          "Content-Type":
              "application/json",

          if (token != null)
            "Authorization":
                token,
        },
      );

      final data =
          jsonDecode(response.body);

      // =================================
      // SUCCESS
      // =================================

      if (response.statusCode == 200) {

        return {

          "success": true,

          "hospitals":

              data["hospitals"] ??

              data ??
              [],
        };
      }

      // =================================
      // FAILED
      // =================================

      return {

        "success": false,

        "message":
            data["msg"] ??
            "Failed to load hospitals",

        "hospitals": [],
      };

    } catch (e) {

      return {

        "success": false,

        "message":
            e.toString(),

        "hospitals": [],
      };
    }
  }

  // =====================================
  // GET SINGLE HOSPITAL
  // =====================================

  static Future<Map<String, dynamic>>
      getHospitalById(
    String id,
  ) async {

    try {

      final token =
          await SessionService
              .getToken();

      final response =
          await http.get(

        Uri.parse(
          "${ApiConfig.baseUrl}/hospital/$id/public",
        ),

        headers: {

          "Content-Type":
              "application/json",

          if (token != null)
            "Authorization":
                token,
        },
      );

      final data =
          jsonDecode(response.body);

      // =================================
      // SUCCESS
      // =================================

      if (response.statusCode == 200) {

        return {

          "success": true,

          "hospital":

              data["hospital"] ??
              data,
        };
      }

      // =================================
      // FAILED
      // =================================

      return {

        "success": false,

        "message":
            data["msg"] ??
            "Hospital not found",
      };

    } catch (e) {

      return {

        "success": false,

        "message":
            e.toString(),
      };
    }
  }
}