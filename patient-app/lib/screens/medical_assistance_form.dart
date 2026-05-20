import 'dart:io';

import 'package:flutter/material.dart';

import 'package:file_picker/file_picker.dart';

import '../services/inquiry_service.dart';

class MedicalAssistanceForm
    extends StatefulWidget {

  const MedicalAssistanceForm({
    super.key,
  });

  @override
  State<MedicalAssistanceForm>
      createState() =>
          _MedicalAssistanceFormState();
}

class _MedicalAssistanceFormState
    extends State<MedicalAssistanceForm> {

  // =====================================
  // CONTROLLERS
  // =====================================

  final TextEditingController
      nameController =
          TextEditingController();

  final TextEditingController
      emailController =
          TextEditingController();

  final TextEditingController
      phoneController =
          TextEditingController();

  final TextEditingController
      symptomsController =
          TextEditingController();

  // =====================================
  // STATES
  // =====================================

  bool isLoading = false;

  String selectedTreatment =
      "Cardiology";

  List<File> reports = [];

  final List<String> treatments = [

    "Cardiology",

    "Neurology",

    "Orthopedics",

    "Oncology",

    "IVF",

    "Organ Transplant",
  ];

  // =====================================
  // PICK REPORTS
  // =====================================

  Future<void> pickReports()
      async {

    final result =
          await FilePicker.platform.pickFiles(
      allowMultiple: true,
    );

    if (result != null) {

      setState(() {

        reports = result.paths

            .where(
              (path) => path != null,
            )

            .map(
              (path) => File(path!),
            )

            .toList();
      });
    }
  }

  // =====================================
  // SUBMIT
  // =====================================

  Future<void> submitInquiry()
      async {

    if (nameController
        .text.isEmpty) {

      showMessage(
        "Enter patient name",
      );

      return;
    }

    setState(() {

      isLoading = true;
    });

    final result =
        await InquiryService
            .submitInquiry(

      hospitalId:
          "GENERAL_INQUIRY",

      patientName:
          nameController.text,

      patientEmail:
          emailController.text,

      patientPhone:
          phoneController.text,

      treatment:
          selectedTreatment,

      symptoms:
          symptomsController.text,

      reports: reports,
    );

    setState(() {

      isLoading = false;
    });

    if (result["success"]) {

      showMessage(
        "Inquiry submitted successfully",
      );

      clearForm();

    } else {

      showMessage(

        result["message"] ??

            "Failed to submit inquiry",
      );
    }
  }

  // =====================================
  // CLEAR
  // =====================================

  void clearForm() {

    nameController.clear();

    emailController.clear();

    phoneController.clear();

    symptomsController.clear();

    setState(() {

      reports = [];
    });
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

      appBar: AppBar(

        title: const Text(
          "Medical Assistance",
        ),
      ),

      body: SingleChildScrollView(

        padding:
            const EdgeInsets.all(24),

        child: Column(

          children: [

            buildField(

              controller:
                  nameController,

              label:
                  "Full Name",
            ),

            buildField(

              controller:
                  emailController,

              label:
                  "Email",
            ),

            buildField(

              controller:
                  phoneController,

              label:
                  "Phone",
            ),

            DropdownButtonFormField(

              initialValue:
                  selectedTreatment,

              decoration:
                  const InputDecoration(

                labelText:
                    "Treatment",
              ),

              items: treatments.map(

                (item) {

                  return DropdownMenuItem(

                    value: item,

                    child: Text(item),
                  );
                },
              ).toList(),

              onChanged: (value) {

                setState(() {

                  selectedTreatment =
                      value!;
                });
              },
            ),

            const SizedBox(height: 20),

            buildField(

              controller:
                  symptomsController,

              label:
                  "Symptoms",

              maxLines: 5,
            ),

            const SizedBox(height: 20),

            ElevatedButton.icon(

              onPressed:
                  pickReports,

              icon: const Icon(
                Icons.upload,
              ),

              label: const Text(
                "Upload Reports",
              ),
            ),

            const SizedBox(height: 30),

            SizedBox(

              width: double.infinity,

              height: 55,

              child: ElevatedButton(

                onPressed:

                    isLoading

                        ? null

                        : submitInquiry,

                child:

                    isLoading

                        ? const CircularProgressIndicator(
                            color:
                                Colors.white,
                          )

                        : const Text(
                            "Submit Inquiry",
                          ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =====================================
  // FIELD
  // =====================================

  Widget buildField({

    required TextEditingController
        controller,

    required String label,

    int maxLines = 1,

  }) {

    return Padding(

      padding:
          const EdgeInsets.only(
        bottom: 20,
      ),

      child: TextField(

        controller: controller,

        maxLines: maxLines,

        decoration: InputDecoration(

          labelText: label,

          border:
              OutlineInputBorder(

            borderRadius:
                BorderRadius.circular(
                    14),
          ),
        ),
      ),
    );
  }
}