import 'package:socket_io_client/socket_io_client.dart'
    as IO;

import '../config/api.dart';

class SocketService {

  static late IO.Socket socket;

  static bool connected = false;

  // ===================================
  // CONNECT
  // ===================================

  static void connect(
      String userId) {

    if (connected) return;

    socket = IO.io(

      ApiConfig.baseUrl
          .replaceAll("/api", ""),

      IO.OptionBuilder()

          .setTransports(
              ['websocket'])

          .disableAutoConnect()

          .enableForceNew()

          .build(),
    );

    socket.connect();

    socket.onConnect((_) {

      connected = true;

      print("Socket Connected");

      socket.emit(
        "join",
        userId,
      );
    });

    socket.onDisconnect((_) {

      connected = false;

      print("Socket Disconnected");
    });

    // =================================
    // NEW INQUIRY
    // =================================

    socket.on(

      "newInquiry",

      (data) {

        print(
          "New Inquiry: $data",
        );
      },
    );

    // =================================
    // UPDATE
    // =================================

    socket.on(

      "inquiryUpdated",

      (data) {

        print(
          "Inquiry Updated: $data",
        );
      },
    );

    // =================================
    // NOTIFICATION
    // =================================

    socket.on(

      "newNotification",

      (data) {

        print(
          "Notification: $data",
        );
      },
    );

    // =================================
    // CHAT
    // =================================

    socket.on(

      "newMessage",

      (data) {

        print(
          "Message: $data",
        );
      },
    );
  }

  // ===================================
  // JOIN ROOM
  // ===================================

  static void joinRoom(
      String roomId) {

    socket.emit(
      "joinRoom",
      roomId,
    );
  }

  // ===================================
  // SEND MESSAGE
  // ===================================

  static void sendMessage({
    required String roomId,
    required String message,
  }) {

    socket.emit(

      "sendMessage",

      {

        "roomId": roomId,

        "message": message,
      },
    );
  }

  // ===================================
  // DISCONNECT
  // ===================================

  static void disconnect() {

    connected = false;

    socket.disconnect();
  }
}