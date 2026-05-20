import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../theme.dart';

import '../widgets/sidebar_navigation.dart';

import '../services/hospital_service.dart';

import '../models/hospital_model.dart';

class HomeDashboard extends StatefulWidget {

  const HomeDashboard({
    super.key,
  });

  @override
  State<HomeDashboard> createState() =>
      _HomeDashboardState();
}

class _HomeDashboardState
    extends State<HomeDashboard> {

  // =====================================
  // STATES
  // =====================================

  bool isLoading = true;

  List<HospitalModel> hospitals = [];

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
Future<void> loadHospitals() async {

  try {

    final result =
        await HospitalService
            .getHospitals();

    if (result["success"]) {

      final List rawHospitals =
          result["hospitals"] ?? [];

      setState(() {

        hospitals = rawHospitals

            .map(

              (hospital) =>

                  HospitalModel.fromJson(
                      hospital),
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

      drawer:
          const SidebarNavigation(),

      appBar: AppBar(

        title: const Text(
          "MedTripz",
        ),

        actions: [

          IconButton(

            icon: const Icon(
              Icons.notifications,
            ),

            onPressed: () {

              Navigator.pushNamed(
                context,
                "/notifications",
              );
            },
          ),
        ],
      ),

      body:

          isLoading

              ? const Center(
                  child:
                      CircularProgressIndicator(),
                )

              : RefreshIndicator(

                  onRefresh:
                      loadHospitals,

                  child:
                      SingleChildScrollView(

                    physics:
                        const AlwaysScrollableScrollPhysics(),

                    child: Column(

                      crossAxisAlignment:
                          CrossAxisAlignment.start,

                      children: [

                        buildHeroBanner(),

                        buildSearchBar(),

                        const SizedBox(
                            height: 28),

                        buildServices(),

                        const SizedBox(
                            height: 28),

                        buildHospitalSection(),

                        const SizedBox(
                            height: 40),
                      ],
                    ),
                  ),
                ),
    );
  }

  // =====================================
  // HERO
  // =====================================

  Widget buildHeroBanner() {

    return Padding(

      padding:
          const EdgeInsets.all(16),

      child: Stack(

        children: [

          ClipRRect(

            borderRadius:
                BorderRadius.circular(
                    24),

            child: Image.asset(

              'assets/images/hospital_apollo.png',

              height: 220,

              width: double.infinity,

              fit: BoxFit.cover,
            ),
          ),

          Container(

            height: 220,

            decoration: BoxDecoration(

              borderRadius:
                  BorderRadius.circular(
                      24),

              gradient: LinearGradient(

                begin:
                    Alignment.topCenter,

                end:
                    Alignment.bottomCenter,

                colors: [

                  Colors.transparent,

                  Colors.black
                      .withOpacity(0.85),
                ],
              ),
            ),
          ),

          const Positioned(

            bottom: 24,

            left: 24,

            child: Column(

              crossAxisAlignment:
                  CrossAxisAlignment.start,

              children: [

                Text(

                  "Trusted Medical Tourism",

                  style: TextStyle(

                    color: Colors.white,

                    fontSize: 26,

                    fontWeight:
                        FontWeight.bold,
                  ),
                ),

                SizedBox(height: 10),

                Text(

                  "India's Advanced Healthcare Network",

                  style: TextStyle(

                    color: Colors.white70,

                    fontSize: 14,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    )
        .animate()
        .fadeIn()
        .slideY(begin: 0.1);
  }

  // =====================================
  // SEARCH
  // =====================================

  Widget buildSearchBar() {

    return Padding(

      padding:
          const EdgeInsets.symmetric(
        horizontal: 16,
      ),

      child: Container(

        height: 60,

        padding:
            const EdgeInsets.symmetric(
          horizontal: 20,
        ),

        decoration: BoxDecoration(

          color: Colors.white,

          borderRadius:
              BorderRadius.circular(
                  18),

          boxShadow: [

            BoxShadow(

              color:
                  Colors.black
                      .withOpacity(0.05),

              blurRadius: 12,
            ),
          ],
        ),

        child: const Row(

          children: [

            Icon(

              Icons.search,

              color:
                  AppColors.primary,
            ),

            SizedBox(width: 16),

            Text(

              "Search hospitals or treatments",

              style: TextStyle(

                color:
                    AppColors.textSecondary,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =====================================
  // SERVICES
  // =====================================

  Widget buildServices() {

    return Padding(

      padding:
          const EdgeInsets.symmetric(
        horizontal: 16,
      ),

      child: Column(

        crossAxisAlignment:
            CrossAxisAlignment.start,

        children: [

          const Text(

            "Patient Services",

            style: TextStyle(

              fontSize: 20,

              fontWeight:
                  FontWeight.bold,
            ),
          ),

          const SizedBox(height: 16),

          GridView.count(

            shrinkWrap: true,

            physics:
                const NeverScrollableScrollPhysics(),

            crossAxisCount: 2,

            mainAxisSpacing: 16,

            crossAxisSpacing: 16,

            childAspectRatio: 1.4,

            children: [

              buildServiceCard(
                "Appointments",
                Icons.calendar_today,
              ),

              buildServiceCard(
                "Medical Visa",
                Icons.description,
              ),

              buildServiceCard(
                "Airport Pickup",
                Icons.local_taxi,
              ),

              buildServiceCard(
                "Emergency",
                Icons.emergency,
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget buildServiceCard(
    String title,
    IconData icon,
  ) {

    return Container(

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
                18),

        border: Border.all(
          color: AppColors.border,
        ),
      ),

      child: Column(

        mainAxisAlignment:
            MainAxisAlignment.center,

        children: [

          Icon(

            icon,

            size: 28,

            color:
                AppColors.primary,
          ),

          const SizedBox(height: 12),

          Text(

            title,

            style: const TextStyle(

              fontWeight:
                  FontWeight.bold,
            ),
          ),
        ],
      ),
    );
  }

  // =====================================
  // HOSPITAL SECTION
  // =====================================

  Widget buildHospitalSection() {

    return Padding(

      padding:
          const EdgeInsets.symmetric(
        horizontal: 16,
      ),

      child: Column(

        crossAxisAlignment:
            CrossAxisAlignment.start,

        children: [

          const Text(

            "Top Hospitals",

            style: TextStyle(

              fontSize: 20,

              fontWeight:
                  FontWeight.bold,
            ),
          ),

          const SizedBox(height: 16),

          hospitals.isEmpty

              ? const Center(

                  child: Padding(

                    padding:
                        EdgeInsets.all(20),

                    child: Text(
                      "No hospitals available",
                    ),
                  ),
                )

              : ListView.builder(

                  shrinkWrap: true,

                  physics:
                      const NeverScrollableScrollPhysics(),

                  itemCount:
                      hospitals.length,

                  itemBuilder:
                      (context, index) {

                    return buildHospitalCard(
                      hospitals[index],
                    );
                  },
                ),
        ],
      ),
    );
  }

  // =====================================
  // HOSPITAL CARD
  // =====================================

  Widget buildHospitalCard(
      HospitalModel hospital) {

    return GestureDetector(

      onTap: () {

        Navigator.pushNamed(

          context,

          "/hospital-details",

          arguments: hospital,
        );
      },

      child: Container(

        margin:
            const EdgeInsets.only(
          bottom: 16,
        ),

        decoration: BoxDecoration(

          color: Colors.white,

          borderRadius:
              BorderRadius.circular(
                  18),

          boxShadow: [

            BoxShadow(

              color:
                  Colors.black
                      .withOpacity(0.04),

              blurRadius: 10,
            ),
          ],
        ),

        child: Column(

          crossAxisAlignment:
              CrossAxisAlignment.start,

          children: [

            ClipRRect(

              borderRadius:
                  const BorderRadius.vertical(
                top: Radius.circular(18),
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

                    color: Colors.grey[200],
                  );
                },
              ),
            ),

            Padding(

              padding:
                  const EdgeInsets.all(
                      16),

              child: Column(

                crossAxisAlignment:
                    CrossAxisAlignment.start,

                children: [

                  Text(

                    hospital.name,

                    style:
                        const TextStyle(

                      fontSize: 18,

                      fontWeight:
                          FontWeight.bold,
                    ),
                  ),

                  const SizedBox(
                      height: 8),

                  Text(

                    hospital.city,

                    style:
                        const TextStyle(

                      color:
                          AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}