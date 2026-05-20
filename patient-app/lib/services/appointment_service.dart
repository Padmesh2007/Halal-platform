import 'dart:convert';

import 'package:http/http.dart'
    as http;

import '../config/api.dart';

import 'token_service.dart';

class AppointmentService {

  // ===================================
  // BOOK APPOINTMENT
  // ===================================

  static Future<Map<String, dynamic>>
      bookAppointment({

    required String hospitalId,

    required String doctorId,

    required String appointmentDate,

    required String timeSlot,

    required String consultationType,

    required String reason,

  }) async {

    try {

      final token =
          await TokenService.getToken();

      final response =
          await http.post(

        Uri.parse(
          "${ApiConfig.baseUrl}/appointments",
        ),

        headers: {

          "Content-Type":
              "application/json",

          "Authorization":
              token ?? "",
        },

        body: jsonEncode({

          "hospitalId":
              hospitalId,

          "doctorId":
              doctorId,

          "appointmentDate":
              appointmentDate,

          "timeSlot":
              timeSlot,

          "consultationType":
              consultationType,

          "reason":
              reason,
        }),
      );

      final data =
          jsonDecode(response.body);

      if (response.statusCode == 201) {

        return {

          "success": true,

          "data": data,
        };
      }

      return {

        "success": false,

        "error":
            data["msg"],
      };

    } catch (e) {

      return {

        "success": false,

        "error":
            e.toString(),
      };
    }
  }

  // ===================================
  // GET PATIENT APPOINTMENTS
  // ===================================

  static Future<List<dynamic>>
      getAppointments() async {

    try {

      final token =
          await TokenService.getToken();

      final response =
          await http.get(

        Uri.parse(
          "${ApiConfig.baseUrl}/appointments/patient",
        ),

        headers: {

          "Authorization":
              token ?? "",
        },
      );

      if (response.statusCode == 200) {

        final data =
            jsonDecode(
              response.body,
            );

        return data["appointments"];
      }

      return [];

    } catch (e) {

      return [];
    }
  }
}