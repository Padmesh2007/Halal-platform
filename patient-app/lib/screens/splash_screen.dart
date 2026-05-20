import 'package:flutter/material.dart';

import '../services/session_service.dart';

class SplashScreen
    extends StatefulWidget {

  const SplashScreen({
    super.key,
  });

  @override
  State<SplashScreen>
      createState() =>
          _SplashScreenState();
}

class _SplashScreenState
    extends State<SplashScreen> {

  @override
  void initState() {

    super.initState();

    checkLogin();
  }

  Future<void> checkLogin()
      async {

    await Future.delayed(
      const Duration(seconds: 2),
    );

    final loggedIn =
        await SessionService
            .isLoggedIn();

    if (!mounted) return;

    if (loggedIn) {

      Navigator.pushReplacementNamed(
        context,
        "/home",
      );

    } else {

      Navigator.pushReplacementNamed(
        context,
        "/auth",
      );
    }
  }

  @override
  Widget build(BuildContext context) {

    return const Scaffold(

      backgroundColor:
          Colors.white,

      body: Center(

        child: Column(

          mainAxisAlignment:
              MainAxisAlignment.center,

          children: [

            FlutterLogo(
              size: 90,
            ),

            SizedBox(
              height: 20,
            ),

            Text(

              "MedTripz",

              style: TextStyle(

                fontSize: 28,

                fontWeight:
                    FontWeight.bold,
              ),
            ),
          ],
        ),
      ),
    );
  }
}