import 'package:flutter/material.dart';

import 'package:flutter_animate/flutter_animate.dart';

import '../theme.dart';

import '../services/hospital_service.dart';

import '../models/hospital_model.dart';

class HospitalsListScreen
    extends StatefulWidget {

  const HospitalsListScreen({
    super.key,
  });

  @override
  State<HospitalsListScreen>
      createState() =>
          _HospitalsListScreenState();
}

class _HospitalsListScreenState
    extends State<HospitalsListScreen> {

  // =====================================
  // STATES
  // =====================================

  List<HospitalModel> hospitals =
      [];

  bool isLoading = true;

  // =====================================
  // INIT
  // =====================================

  @override
  void initState() {

    super.initState();

    loadHospitals();
  }

  // =====================================
  // LOAD HOSPITALS
  // =====================================

  Future<void> loadHospitals()
      async {

    try {

      final result =
          await HospitalService
              .getHospitals();

      if (result["success"]) {

        final List rawHospitals =
            result["hospitals"] ??
                [];

        setState(() {

          hospitals = rawHospitals

              .map(

                (hospital) =>

                    HospitalModel
                        .fromJson(
                  hospital,
                ),
              )

              .toList();

          isLoading = false;
        });

      } else {

        setState(() {

          isLoading = false;
        });
      }

    } catch (e) {

      setState(() {

        isLoading = false;
      });

      debugPrint(
        e.toString(),
      );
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
          "Best Hospitals",
        ),
      ),

      body:

          isLoading

              ? const Center(

                  child:
                      CircularProgressIndicator(),
                )

              : hospitals.isEmpty

                  ? const Center(

                      child: Text(
                        "No Hospitals Found",
                      ),
                    )

                  : ListView.builder(

                      padding:
                          const EdgeInsets.all(
                              16),

                      itemCount:
                          hospitals.length,

                      itemBuilder:
                          (context, index) {

                        return _buildHospitalCard(

                          hospitals[index],

                        ).animate()

                            .fadeIn()

                            .slideY(

                              begin: 0.1,

                              end: 0,
                            );
                      },
                    ),
    );
  }

  // =====================================
  // CARD
  // =====================================

  Widget _buildHospitalCard(
    HospitalModel hospital,
  ) {

    return Container(

      margin:
          const EdgeInsets.only(
        bottom: 20,
      ),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
                20),

        border: Border.all(

          color:
              AppColors.border,
        ),
      ),

      child: Column(

        crossAxisAlignment:
            CrossAxisAlignment.start,

        children: [

          // ===============================
          // IMAGE
          // ===============================

          ClipRRect(

            borderRadius:
                const BorderRadius.vertical(

              top:
                  Radius.circular(20),
            ),

            child: Image.network(

              hospital.bannerImage,

              height: 180,

              width: double.infinity,

              fit: BoxFit.cover,

              errorBuilder:
                  (_, __, ___) {

                return Container(

                  height: 180,

                  color:
                      Colors.grey[300],

                  child: const Center(

                    child: Icon(

                      Icons.local_hospital,

                      size: 60,
                    ),
                  ),
                );
              },
            ),
          ),

          // ===============================
          // DETAILS
          // ===============================

          Padding(

            padding:
                const EdgeInsets.all(
                    20),

            child: Column(

              crossAxisAlignment:
                  CrossAxisAlignment.start,

              children: [

                Text(

                  hospital.name,

                  style:
                      const TextStyle(

                    fontSize: 22,

                    fontWeight:
                        FontWeight.bold,
                  ),
                ),

                const SizedBox(
                    height: 10),

                Row(

                  children: [

                    const Icon(

                      Icons.location_on,

                      size: 18,

                      color:
                          AppColors.primary,
                    ),

                    const SizedBox(
                        width: 6),

                    Expanded(

                      child: Text(

                        "${hospital.city}, ${hospital.country}",

                        style:
                            const TextStyle(

                          color: AppColors
                              .textSecondary,
                        ),
                      ),
                    ),
                  ],
                ),

                const SizedBox(
                    height: 20),

                SizedBox(

                  width:
                      double.infinity,

                  height: 50,

                  child:
                      ElevatedButton(

                    onPressed: () {

                      Navigator.pushNamed(

                        context,

                        "/hospital-details",

                        arguments:
                            hospital.id,
                      );
                    },

                    child: const Text(
                      "View Hospital",
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}