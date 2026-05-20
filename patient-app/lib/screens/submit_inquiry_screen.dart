import 'dart:io';

import 'package:flutter/material.dart';

import 'package:file_picker/file_picker.dart';


import '../services/inquiry_service.dart';

class SubmitInquiryScreen
    extends StatefulWidget {

  const SubmitInquiryScreen({
    super.key,
  });

  @override
  State<SubmitInquiryScreen>
      createState() =>
          _SubmitInquiryScreenState();
}

class _SubmitInquiryScreenState
    extends State<SubmitInquiryScreen> {

  // =====================================
  // CONTROLLERS
  // =====================================

  final TextEditingController
      patientNameController =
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

  late String hospitalId;

  final List<String> treatments = [

    "Cardiology",

    "Neurology",

    "Orthopedics",

    "Oncology",

    "IVF",

    "Organ Transplant",

    "Cosmetic Surgery",
  ];

  // =====================================
  // INIT
  // =====================================

  @override
  void didChangeDependencies() {

    super.didChangeDependencies();

    hospitalId =
        ModalRoute.of(context)!
            .settings
            .arguments as String;
  }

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
  // SUBMIT INQUIRY
  // =====================================

  Future<void> submitInquiry()
      async {

    if (patientNameController
        .text.isEmpty) {

      showMessage(
        "Enter patient name",
      );

      return;
    }

    if (phoneController
        .text.isEmpty) {

      showMessage(
        "Enter phone number",
      );

      return;
    }

    setState(() {

      isLoading = true;
    });

    final result =
        await InquiryService
            .submitInquiry(

      hospitalId: hospitalId,

      patientName:
          patientNameController.text,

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

      if (!mounted) return;

      showMessage(
        "Inquiry submitted successfully",
      );

      Navigator.pop(context);

    } else {

      showMessage(

        result["message"] ??
            "Failed to submit inquiry",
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

      appBar: AppBar(

        title: const Text(
          "Submit Inquiry",
        ),
      ),

      body: SingleChildScrollView(

        padding:
            const EdgeInsets.all(20),

        child: Column(

          crossAxisAlignment:
              CrossAxisAlignment.start,

          children: [

            buildTextField(

              controller:
                  patientNameController,

              label:
                  "Patient Name",
            ),

            buildTextField(

              controller:
                  emailController,

              label:
                  "Email",
            ),

            buildTextField(

              controller:
                  phoneController,

              label:
                  "Phone Number",
            ),

            const SizedBox(height: 20),

            const Text(

              "Treatment Required",

              style: TextStyle(

                fontWeight:
                    FontWeight.bold,
              ),
            ),

            const SizedBox(height: 10),

            DropdownButtonFormField(

             initialValue: selectedTreatment,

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

            buildTextField(

              controller:
                  symptomsController,

              label:
                  "Symptoms / Medical Details",

              maxLines: 5,
            ),

            const SizedBox(height: 24),

            buildUploadButton(),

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
  // TEXT FIELD
  // =====================================

  Widget buildTextField({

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

  // =====================================
  // REPORT UPLOAD
  // =====================================

  Widget buildUploadButton() {

    return Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        ElevatedButton.icon(

          onPressed: pickReports,

          icon: const Icon(
            Icons.upload_file,
          ),

          label: const Text(
            "Upload Reports",
          ),
        ),

        const SizedBox(height: 12),

        if (reports.isNotEmpty)

          Column(

            children: reports.map(

              (file) {

                return ListTile(

                  leading:
                      const Icon(
                    Icons.insert_drive_file,
                  ),

                  title: Text(

                    file.path
                        .split("/")
                        .last,
                  ),
                );
              },
            ).toList(),
          ),
      ],
    );
  }
}