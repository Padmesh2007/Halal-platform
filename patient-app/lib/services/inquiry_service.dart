import 'dart:convert';

import 'dart:io';

import 'package:http/http.dart'
    as http;

import '../config/api.dart';

import 'session_service.dart';

class InquiryService {

  // =====================================
  // SUBMIT INQUIRY
  // =====================================

  static Future<Map<String, dynamic>>
      submitInquiry({

    required String hospitalId,

    required String patientName,

    required String patientEmail,

    required String patientPhone,

    required String treatment,

    required String symptoms,

    required List<File> reports,

  }) async {

    try {

      final token =
          await SessionService
              .getToken();

      final request =
          http.MultipartRequest(

        "POST",

        Uri.parse(
          "${ApiConfig.baseUrl}/inquiry",
        ),
      );

      // =================================
      // HEADERS
      // =================================

      request.headers.addAll({

        "Authorization":
            token ?? "",
      });

      // =================================
      // FORM FIELDS
      // =================================

      request.fields.addAll({

        "hospitalId":
            hospitalId,

        "patientName":
            patientName,

        "patientEmail":
            patientEmail,

        "patientPhone":
            patientPhone,

        "treatmentInterest":
            treatment,

        "message":
            symptoms,
      });

      // =================================
      // REPORT FILES
      // =================================

      for (File file in reports) {

        request.files.add(

          await http.MultipartFile
              .fromPath(

            "reports",

            file.path,
          ),
        );
      }

      // =================================
      // SEND
      // =================================

      final streamedResponse =
          await request.send();

      final response =
          await http.Response.fromStream(
        streamedResponse,
      );

      final data =
          jsonDecode(response.body);

      if (response.statusCode == 200 ||

          response.statusCode == 201) {

        return {

          "success": true,

          "data": data,
        };
      }

      return {

        "success": false,

        "message":

            data["msg"] ??

            "Inquiry submission failed",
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
  // GET PATIENT INQUIRIES
  // =====================================

  static Future<Map<String, dynamic>>
      getPatientInquiries() async {

    try {

      final token =
          await SessionService
              .getToken();

      final response =
          await http.get(

        Uri.parse(
          "${ApiConfig.baseUrl}/inquiry/patient",
        ),

        headers: {

          "Authorization":
              token ?? "",

          "Content-Type":
              "application/json",
        },
      );

      final data =
          jsonDecode(response.body);

      if (response.statusCode == 200) {

        return {

          "success": true,

          "inquiries":

              data["inquiries"] ??

              [],
        };
      }

      return {

        "success": false,

        "message":

            data["msg"] ??

            "Failed to load inquiries",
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
  // GET SINGLE INQUIRY
  // =====================================

  static Future<Map<String, dynamic>>
      getInquiryById(
          String inquiryId) async {

    try {

      final token =
          await SessionService
              .getToken();

      final response =
          await http.get(

        Uri.parse(

          "${ApiConfig.baseUrl}/inquiry/$inquiryId",
        ),

        headers: {

          "Authorization":
              token ?? "",
        },
      );

      final data =
          jsonDecode(response.body);

      if (response.statusCode == 200) {

        return {

          "success": true,

          "inquiry":
              data["inquiry"],
        };
      }

      return {

        "success": false,

        "message":

            data["msg"] ??

            "Inquiry not found",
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