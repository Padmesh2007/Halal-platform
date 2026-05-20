import 'package:flutter/material.dart';

import '../services/inquiry_service.dart';

import '../services/socket_service.dart';

class PatientInquiryTrackingScreen
    extends StatefulWidget {

  const PatientInquiryTrackingScreen({
    super.key,
  });

  @override
  State<PatientInquiryTrackingScreen>
      createState() =>
          _PatientInquiryTrackingScreenState();
}

class _PatientInquiryTrackingScreenState
    extends State<
        PatientInquiryTrackingScreen> {

  // =====================================
  // STATES
  // =====================================

  bool isLoading = true;

  List<dynamic> inquiries = [];

  // =====================================
  // INIT
  // =====================================

  @override
  void initState() {

    super.initState();

    loadInquiries();

    setupRealtime();
  }

  // =====================================
  // LOAD
  // =====================================

  Future<void> loadInquiries()
      async {

    final result =
        await InquiryService
            .getPatientInquiries();

    if (result["success"]) {

      setState(() {

        inquiries =
            result["inquiries"];

        isLoading = false;
      });

    } else {

      setState(() {

        isLoading = false;
      });
    }
  }

  // =====================================
  // REALTIME
  // =====================================

  void setupRealtime() {

    SocketService.socket.on(

      "inquiryUpdated",

      (data) {

        loadInquiries();
      },
    );

    SocketService.socket.on(

      "newAppointment",

      (data) {

        loadInquiries();
      },
    );
  }

  // =====================================
  // STATUS COLOR
  // =====================================

  Color getStatusColor(
      String status) {

    switch (status) {

      case "pending":
        return Colors.orange;

      case "assigned":
        return Colors.blue;

      case "accepted":
        return Colors.green;

      case "rejected":
        return Colors.red;

      case "completed":
        return Colors.purple;

      default:
        return Colors.grey;
    }
  }

  // =====================================
  // UI
  // =====================================

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      appBar: AppBar(

        title: const Text(
          "My Inquiries",
        ),
      ),

      body:

          isLoading

              ? const Center(
                  child:
                      CircularProgressIndicator(),
                )

              : inquiries.isEmpty

                  ? const Center(
                      child: Text(
                        "No inquiries found",
                      ),
                    )

                  : RefreshIndicator(

                      onRefresh:
                          loadInquiries,

                      child: ListView.builder(

                        padding:
                            const EdgeInsets.all(
                          16,
                        ),

                        itemCount:
                            inquiries.length,

                        itemBuilder:
                            (context, index) {

                          final inquiry =
                              inquiries[index];

                          return buildInquiryCard(
                            inquiry,
                          );
                        },
                      ),
                    ),
    );
  }

  // =====================================
  // CARD
  // =====================================

  Widget buildInquiryCard(
      dynamic inquiry) {

    final hospital =
        inquiry["hospitalId"];

    final status =
        inquiry["status"] ??
            "pending";

    return Container(

      margin:
          const EdgeInsets.only(
        bottom: 18,
      ),

      padding:
          const EdgeInsets.all(18),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
          18,
        ),

        boxShadow: [

          BoxShadow(

            color:
                Colors.black.withOpacity(
              0.05,
            ),

            blurRadius: 10,
          ),
        ],
      ),

      child: Column(

        crossAxisAlignment:
            CrossAxisAlignment.start,

        children: [

          // =================================
          // TOP
          // =================================

          Row(

            mainAxisAlignment:
                MainAxisAlignment
                    .spaceBetween,

            children: [

              Expanded(

                child: Text(

                  inquiry[
                          "treatmentInterest"] ??
                      "General Consultation",

                  style:
                      const TextStyle(

                    fontSize: 18,

                    fontWeight:
                        FontWeight.bold,
                  ),
                ),
              ),

              Container(

                padding:
                    const EdgeInsets.symmetric(

                  horizontal: 12,

                  vertical: 6,
                ),

                decoration:
                    BoxDecoration(

                  color:
                      getStatusColor(
                    status,
                  ),

                  borderRadius:
                      BorderRadius.circular(
                    30,
                  ),
                ),

                child: Text(

                  status.toUpperCase(),

                  style:
                      const TextStyle(

                    color:
                        Colors.white,

                    fontWeight:
                        FontWeight.bold,

                    fontSize: 12,
                  ),
                ),
              ),
            ],
          ),

          const SizedBox(height: 14),

          // =================================
          // HOSPITAL
          // =================================

          Row(

            children: [

              const Icon(
                Icons.local_hospital,
              ),

              const SizedBox(width: 10),

              Expanded(

                child: Text(

                  hospital != null

                      ? hospital["name"] ??
                          "Hospital"

                      : "Waiting for Assignment",

                  style:
                      const TextStyle(

                    fontSize: 15,
                  ),
                ),
              ),
            ],
          ),

          const SizedBox(height: 10),

          // =================================
          // MESSAGE
          // =================================

          Text(

            inquiry["message"] ??
                "",

            maxLines: 3,

            overflow:
                TextOverflow.ellipsis,
          ),

          const SizedBox(height: 16),

          // =================================
          // APPOINTMENT
          // =================================

          if (inquiry["appointment"] !=
              null)

            Container(

              padding:
                  const EdgeInsets.all(
                12,
              ),

              decoration:
                  BoxDecoration(

                color:
                    Colors.green
                        .withOpacity(
                  0.08,
                ),

                borderRadius:
                    BorderRadius.circular(
                  14,
                ),
              ),

              child: const Row(

                children: [

                  Icon(
                    Icons.calendar_month,
                    color: Colors.green,
                  ),

                  SizedBox(width: 10),

                  Expanded(

                    child: Text(

                      "Appointment Scheduled",

                      style:
                          TextStyle(

                        fontWeight:
                            FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
            ),

          const SizedBox(height: 16),

          // =================================
          // TIMELINE
          // =================================

          if (inquiry["trackingLogs"] !=
              null)

            Column(

              children:

                  (inquiry[
                              "trackingLogs"]
                          as List)

                      .map(

                (log) {

                  return buildTimeline(
                    log,
                  );
                },
              ).toList(),
            ),
        ],
      ),
    );
  }

  // =====================================
  // TIMELINE ITEM
  // =====================================

  Widget buildTimeline(
      dynamic log) {

    return Row(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        Column(

          children: [

            Container(

              width: 12,

              height: 12,

              decoration:
                  const BoxDecoration(

                color: Colors.blue,

                shape:
                    BoxShape.circle,
              ),
            ),

            Container(

              width: 2,

              height: 40,

              color:
                  Colors.grey.shade300,
            ),
          ],
        ),

        const SizedBox(width: 12),

        Expanded(

          child: Padding(

            padding:
                const EdgeInsets.only(
              bottom: 16,
            ),

            child: Column(

              crossAxisAlignment:
                  CrossAxisAlignment
                      .start,

              children: [

                Text(

                  log["status"] ??
                      "",

                  style:
                      const TextStyle(

                    fontWeight:
                        FontWeight.bold,
                  ),
                ),

                const SizedBox(height: 4),

                Text(
                  log["note"] ?? "",
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}