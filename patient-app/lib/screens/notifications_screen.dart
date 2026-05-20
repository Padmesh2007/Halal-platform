import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../theme.dart';

class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final notifications = [
      NotificationItem(
        title: 'Appointment Reminder',
        message: 'Your consultation with Dr. Sharma at Apollo Hospital is scheduled for tomorrow at 10:30 AM.',
        type: NotificationType.appointment,
        time: '2h ago',
        isNew: true,
      ),
      NotificationItem(
        title: 'Emergency Alert',
        message: 'Heavy traffic reported near Sarita Vihar. Please plan your travel to the hospital accordingly.',
        type: NotificationType.emergency,
        time: '5h ago',
        isNew: true,
      ),
      NotificationItem(
        title: 'Hospital Update',
        message: 'Artemis Hospital has launched a new Robotic Surgery department. View more details.',
        type: NotificationType.update,
        time: '1d ago',
        isNew: false,
      ),
      NotificationItem(
        title: 'Document Verified',
        message: 'Your medical visa invitation letter has been verified and is ready for download.',
        type: NotificationType.update,
        time: '2d ago',
        isNew: false,
      ),
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('Notifications'),
        centerTitle: true,
        backgroundColor: Colors.white,
        foregroundColor: AppColors.textPrimary,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 20),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: ListView.separated(
        padding: const EdgeInsets.all(20),
        itemCount: notifications.length,
        separatorBuilder: (context, index) => const SizedBox(height: 12),
        itemBuilder: (context, index) {
          final item = notifications[index];
          return _buildNotificationCard(item)
              .animate(delay: (index * 100).ms)
              .fadeIn()
              .slideX(begin: 0.1, end: 0);
        },
      ),
    );
  }

  Widget _buildNotificationCard(NotificationItem item) {
    IconData icon;
    Color color;

    switch (item.type) {
      case NotificationType.appointment:
        icon = Icons.calendar_today_rounded;
        color = Colors.blue;
        break;
      case NotificationType.emergency:
        icon = Icons.warning_amber_rounded;
        color = Colors.red;
        break;
      case NotificationType.update:
        icon = Icons.info_outline_rounded;
        color = Colors.green;
        break;
    }

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: item.isNew ? AppColors.primary.withOpacity(0.03) : Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: item.isNew ? AppColors.primary.withOpacity(0.1) : AppColors.border.withOpacity(0.5)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: color, size: 22),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      item.title,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 15,
                        color: item.isNew ? AppColors.primary : AppColors.textPrimary,
                      ),
                    ),
                    Text(
                      item.time,
                      style: const TextStyle(fontSize: 11, color: AppColors.textSecondary),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                Text(
                  item.message,
                  style: const TextStyle(
                    fontSize: 13,
                    color: AppColors.textSecondary,
                    height: 1.4,
                  ),
                ),
              ],
            ),
          ),
          if (item.isNew)
            Container(
              margin: const EdgeInsets.only(left: 8),
              width: 8,
              height: 8,
              decoration: const BoxDecoration(color: AppColors.primary, shape: BoxShape.circle),
            ),
        ],
      ),
    );
  }
}

enum NotificationType { appointment, emergency, update }

class NotificationItem {
  final String title;
  final String message;
  final NotificationType type;
  final String time;
  final bool isNew;

  NotificationItem({
    required this.title,
    required this.message,
    required this.type,
    required this.time,
    required this.isNew,
  });
}
