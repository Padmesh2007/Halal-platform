import 'package:shared_preferences/shared_preferences.dart';

class SessionService {

  static const String tokenKey =
      "auth_token";

  // =====================================
  // SAVE LOGIN
  // =====================================

  static Future<void> saveLogin(
      String token) async {

    final prefs =
        await SharedPreferences
            .getInstance();

    await prefs.setString(
      tokenKey,
      token,
    );
  }

  // =====================================
  // GET TOKEN
  // =====================================

  static Future<String?>
      getToken() async {

    final prefs =
        await SharedPreferences
            .getInstance();

    return prefs.getString(
      tokenKey,
    );
  }

  // =====================================
  // CHECK LOGIN
  // =====================================

  static Future<bool>
      isLoggedIn() async {

    final token =
        await getToken();

    return token != null &&
        token.isNotEmpty;
  }

  // =====================================
  // LOGOUT
  // =====================================

  static Future<void> logout()
      async {

    final prefs =
        await SharedPreferences
            .getInstance();

    await prefs.remove(
      tokenKey,
    );
  }
}