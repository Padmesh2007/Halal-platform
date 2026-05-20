import 'package:flutter/material.dart';

import 'package:flutter_animate/flutter_animate.dart';

import '../theme.dart';

import '../models/hospital_model.dart';

import '../services/hospital_service.dart';

class HospitalDetailsScreen
    extends StatefulWidget {

  const HospitalDetailsScreen({
    super.key,
  });

  @override
  State<HospitalDetailsScreen>
      createState() =>
          _HospitalDetailsScreenState();
}

class _HospitalDetailsScreenState
    extends State<HospitalDetailsScreen> {

  // =====================================
  // STATES
  // =====================================

  bool isLoading = true;

  HospitalModel? hospital;

  // =====================================
  // INIT
  // =====================================

  @override
  void didChangeDependencies() {

    super.didChangeDependencies();

    final hospitalId =
        ModalRoute.of(context)!
            .settings
            .arguments as String;

    loadHospital(hospitalId);
  }

  // =====================================
  // LOAD HOSPITAL
  // =====================================

  Future<void> loadHospital(
      String id) async {

    try {

      final result =
          await HospitalService
              .getHospitalById(id);

      if (result["success"]) {

        setState(() {

          hospital =
              HospitalModel.fromJson(
            result["hospital"],
          );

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
    }
  }

  // =====================================
  // UI
  // =====================================

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      body:

          isLoading

              ? const Center(

                  child:
                      CircularProgressIndicator(),
                )

              : hospital == null

                  ? const Center(

                      child: Text(
                        "Hospital not found",
                      ),
                    )

                  : CustomScrollView(

                      slivers: [

                        buildAppBar(),

                        buildBody(),
                      ],
                    ),

      bottomSheet:

          hospital == null

              ? null

              : buildBottomBar(),
    );
  }

  // =====================================
  // APP BAR
  // =====================================

  Widget buildAppBar() {

    return SliverAppBar(

      expandedHeight: 300,

      pinned: true,

      stretch: true,

      backgroundColor:
          AppColors.primary,

      leading: IconButton(

        icon: const Icon(

          Icons.arrow_back_ios_new,

          color: Colors.white,

          size: 20,
        ),

        onPressed: () {

          Navigator.pop(context);
        },
      ),

      actions: [

        IconButton(

          icon: const Icon(

            Icons.favorite_border,

            color: Colors.white,
          ),

          onPressed: () {},
        ),

        IconButton(

          icon: const Icon(

            Icons.share_outlined,

            color: Colors.white,
          ),

          onPressed: () {},
        ),
      ],

      flexibleSpace:
          FlexibleSpaceBar(

        background: Stack(

          fit: StackFit.expand,

          children: [

            Image.network(

              hospital!.bannerImage,

              fit: BoxFit.cover,

              errorBuilder:
                  (_, __, ___) {

                return Container(

                  color: Colors.grey[300],
                );
              },
            ),

            const DecoratedBox(

              decoration: BoxDecoration(

                gradient:
                    LinearGradient(

                  begin:
                      Alignment.topCenter,

                  end:
                      Alignment.bottomCenter,

                  colors: [

                    Colors.transparent,

                    Colors.black54,
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =====================================
  // BODY
  // =====================================

  Widget buildBody() {

    return SliverToBoxAdapter(

      child: Padding(

        padding:
            const EdgeInsets.symmetric(

          horizontal: 24,

          vertical: 24,
        ),

        child: Column(

          crossAxisAlignment:
              CrossAxisAlignment.start,

          children: [

            buildBadge(),

            const SizedBox(height: 16),

            buildHospitalName(),

            const SizedBox(height: 12),

            buildLocation(),

            const SizedBox(height: 20),

            buildRating(),

            const SizedBox(height: 32),

            buildDepartments(),

            const SizedBox(height: 32),

            buildDoctors(),

            const SizedBox(height: 40),

            buildAbout(),

            const SizedBox(height: 32),

            buildStats(),

            const SizedBox(height: 32),

            buildAmenities(),

            const SizedBox(height: 120),
          ],
        ),
      ),
    );
  }

  // =====================================
  // BADGE
  // =====================================

  Widget buildBadge() {

    return Container(

      padding:
          const EdgeInsets.symmetric(

        horizontal: 10,

        vertical: 6,
      ),

      decoration: BoxDecoration(

        color:
            AppColors.primaryLight,

        borderRadius:
            BorderRadius.circular(8),
      ),

      child: const Text(

        'TOP RATED HOSPITAL',

        style: TextStyle(

          color:
              AppColors.primary,

          fontSize: 10,

          fontWeight:
              FontWeight.bold,

          letterSpacing: 1,
        ),
      ),
    )
        .animate()
        .fadeIn()
        .slideX();
  }

  // =====================================
  // HOSPITAL NAME
  // =====================================

  Widget buildHospitalName() {

    return Text(

      hospital!.name,

      style: const TextStyle(

        fontSize: 28,

        fontWeight:
            FontWeight.bold,
      ),
    )
        .animate()
        .fadeIn(delay: 200.ms)
        .slideX();
  }

  // =====================================
  // LOCATION
  // =====================================

  Widget buildLocation() {

    return Row(

      children: [

        const Icon(

          Icons.location_on_rounded,

          size: 18,

          color:
              AppColors.primary,
        ),

        const SizedBox(width: 8),

        Text(

          "${hospital!.city}, ${hospital!.country}",

          style: const TextStyle(

            color:
                AppColors.textSecondary,

            fontSize: 16,
          ),
        ),
      ],
    )
        .animate()
        .fadeIn(delay: 300.ms)
        .slideX();
  }

  // =====================================
  // RATING
  // =====================================

  Widget buildRating() {

    return Row(

      children: [

        const Text(

          '4.8',

          style: TextStyle(

            fontSize: 32,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        const SizedBox(width: 8),

        Column(

          crossAxisAlignment:
              CrossAxisAlignment.start,

          children: [

            Row(

              children: List.generate(

                5,

                (index) => const Icon(

                  Icons.star,

                  color: Colors.amber,

                  size: 16,
                ),
              ),
            ),

            const Text(

              'International reviews',

              style: TextStyle(

                color:
                    AppColors.textSecondary,

                fontSize: 12,
              ),
            ),
          ],
        ),
      ],
    );
  }

  // =====================================
  // DEPARTMENTS
  // =====================================

  Widget buildDepartments() {

    final departments = [

      'Cardiology',

      'Neurology',

      'Orthopedics',

      'Oncology',
    ];

    return Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        const Text(

          'Specialized Departments',

          style: TextStyle(

            fontSize: 20,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        const SizedBox(height: 16),

        SizedBox(

          height: 100,

          child: ListView.builder(

            scrollDirection:
                Axis.horizontal,

            itemCount:
                departments.length,

            itemBuilder:
                (context, index) {

              return buildDepartmentItem(
                departments[index],
              );
            },
          ),
        ),
      ],
    );
  }

  // =====================================
  // DEPARTMENT ITEM
  // =====================================

  Widget buildDepartmentItem(
      String label) {

    return Container(

      width: 110,

      margin:
          const EdgeInsets.only(
        right: 12,
      ),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
                16),

        border: Border.all(

          color:
              AppColors.border,
        ),
      ),

      child: Column(

        mainAxisAlignment:
            MainAxisAlignment.center,

        children: [

          const Icon(

            Icons.local_hospital,

            color:
                AppColors.primary,
          ),

          const SizedBox(height: 8),

          Text(

            label,

            textAlign:
                TextAlign.center,
          ),
        ],
      ),
    );
  }

  // =====================================
  // DOCTORS
  // =====================================

  Widget buildDoctors() {

    return Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        const Text(

          'Specialists',

          style: TextStyle(

            fontSize: 20,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        const SizedBox(height: 16),

        buildDoctorCard(
          "Dr. Rajesh Kumar",
          "Cardiologist",
        ),

        const SizedBox(height: 12),

        buildDoctorCard(
          "Dr. Sarah Mitchell",
          "Neurologist",
        ),
      ],
    );
  }

  // =====================================
  // DOCTOR CARD
  // =====================================

  Widget buildDoctorCard(
    String name,
    String role,
  ) {

    return Container(

      padding:
          const EdgeInsets.all(14),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
                16),

        border: Border.all(

          color:
              AppColors.border,
        ),
      ),

      child: Row(

        children: [

          CircleAvatar(

            radius: 28,

            backgroundColor:
                AppColors.primary
                    .withOpacity(0.1),

            child: const Icon(

              Icons.person,

              color:
                  AppColors.primary,
            ),
          ),

          const SizedBox(width: 16),

          Expanded(

            child: Column(

              crossAxisAlignment:
                  CrossAxisAlignment.start,

              children: [

                Text(

                  name,

                  style:
                      const TextStyle(

                    fontWeight:
                        FontWeight.bold,

                    fontSize: 16,
                  ),
                ),

                Text(role),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // =====================================
  // ABOUT
  // =====================================

  Widget buildAbout() {

    return const Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        Text(

          'About Hospital',

          style: TextStyle(

            fontSize: 20,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        SizedBox(height: 12),

        Text(

          'Advanced healthcare facility providing international treatment and medical tourism support.',

          style: TextStyle(

            color:
                AppColors.textSecondary,

            height: 1.6,
          ),
        ),
      ],
    );
  }

  // =====================================
  // STATS
  // =====================================

  Widget buildStats() {

    return Row(

      mainAxisAlignment:
          MainAxisAlignment.spaceBetween,

      children: [

        buildStat(
          "EST.",
          "1996",
        ),

        buildStat(
          "BEDS",
          "700+",
        ),

        buildStat(
          "DOCTORS",
          "200+",
        ),
      ],
    );
  }

  Widget buildStat(
    String label,
    String value,
  ) {

    return Column(

      children: [

        Text(

          label,

          style: const TextStyle(

            fontSize: 10,

            color:
                AppColors.textSecondary,
          ),
        ),

        const SizedBox(height: 6),

        Text(

          value,

          style: const TextStyle(

            fontSize: 20,

            fontWeight:
                FontWeight.bold,

            color:
                AppColors.primary,
          ),
        ),
      ],
    );
  }

  // =====================================
  // AMENITIES
  // =====================================

  Widget buildAmenities() {

    return Column(

      crossAxisAlignment:
          CrossAxisAlignment.start,

      children: [

        const Text(

          'Amenities',

          style: TextStyle(

            fontSize: 20,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        const SizedBox(height: 16),

        Wrap(

          spacing: 12,

          runSpacing: 12,

          children: [

            buildAmenity(
              "Translator",
              Icons.translate,
            ),

            buildAmenity(
              "Airport Pickup",
              Icons.flight_land,
            ),

            buildAmenity(
              "WiFi",
              Icons.wifi,
            ),

            buildAmenity(
              "Currency Exchange",
              Icons.currency_exchange,
            ),
          ],
        ),
      ],
    );
  }

  Widget buildAmenity(
    String label,
    IconData icon,
  ) {

    return Container(

      width: 160,

      padding:
          const EdgeInsets.all(12),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(
                12),

        border: Border.all(

          color:
              AppColors.border,
        ),
      ),

      child: Row(

        children: [

          Icon(

            icon,

            color:
                AppColors.primary,
          ),

          const SizedBox(width: 10),

          Expanded(

            child: Text(label),
          ),
        ],
      ),
    );
  }

  // =====================================
  // BOTTOM BAR
  // =====================================

  Widget buildBottomBar() {

    return Container(

      height: 80,

      padding:
          const EdgeInsets.symmetric(

        horizontal: 20,

        vertical: 12,
      ),

      decoration: BoxDecoration(

        color: Colors.white,

        boxShadow: [

          BoxShadow(

            color:
                Colors.black
                    .withOpacity(0.05),

            blurRadius: 10,

            offset:
                const Offset(0, -5),
          ),
        ],
      ),

      child: Row(

        children: [

          Container(

            padding:
                const EdgeInsets.all(
                    12),

            decoration: BoxDecoration(

              border: Border.all(

                color:
                    AppColors.border,
              ),

              borderRadius:
                  BorderRadius.circular(
                      8),
            ),

            child: const Icon(

              Icons.chat_bubble_outline,
            ),
          ),

          const SizedBox(width: 16),

          Expanded(

            child: ElevatedButton(

              onPressed: () {

                Navigator.pushNamed(

                  context,

                  "/submit-inquiry",

                  arguments:
                      hospital!.id,
                );
              },

              child: const Text(
                'Submit Request',
              ),
            ),
          ),
        ],
      ),
    );
  }
}