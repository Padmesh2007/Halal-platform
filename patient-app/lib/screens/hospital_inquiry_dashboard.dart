import 'package:flutter/material.dart';

class HospitalInquiryDashboard
    extends StatelessWidget {

  const HospitalInquiryDashboard({
    super.key,
  });

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      appBar: AppBar(

        title: const Text(
          "Hospital Inquiries",
        ),
      ),

      body: const Center(

        child: Text(

          "Hospital Inquiry Dashboard",
        ),
      ),
    );
  }
}