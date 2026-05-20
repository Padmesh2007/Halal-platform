import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../theme.dart';
import '../screens/patient_stories_screen.dart';
import '../screens/medical_blogs_screen.dart';
import '../screens/about_us_screen.dart';

class SidebarNavigation extends StatelessWidget {
  const SidebarNavigation({super.key});

  @override
  Widget build(BuildContext context) {
    return Drawer(
      backgroundColor: Colors.white,
      elevation: 0,
      width: 320,
      child: SafeArea(
        child: Column(
          children: [
            // User Header
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32),
              child: Row(
                children: [
                  Stack(
                    children: [
                      Container(
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          border: Border.all(color: AppColors.primary.withOpacity(0.1), width: 3),
                        ),
                        child: const CircleAvatar(
                          radius: 32,
                          backgroundImage: AssetImage('assets/images/patient_john.png'),
                        ),
                      ),
                      Positioned(
                        right: 2,
                        bottom: 4,
                        child: Container(
                          width: 14,
                          height: 14,
                          decoration: BoxDecoration(
                            color: AppColors.secondary,
                            shape: BoxShape.circle,
                            border: Border.all(color: Colors.white, width: 2),
                          ),
                        ),
                      ),
                    ],
                  ).animate().scale(duration: 400.ms),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'John Doe',
                          style: TextStyle(
                            fontSize: 20,
                            fontWeight: FontWeight.bold,
                            color: AppColors.textPrimary,
                          ),
                        ).animate().fadeIn(delay: 200.ms),
                        const Text(
                          'john.doe@medtripz.com',
                          style: TextStyle(
                            fontSize: 13,
                            color: AppColors.textSecondary,
                          ),
                        ).animate().fadeIn(delay: 300.ms),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            
            // Menu Items
            const SizedBox(height: 8),
            _buildDrawerItem(
              context,
              icon: Icons.auto_stories_rounded,
              title: 'Patient Stories',
              delay: 400,
              onTap: () {
                Navigator.pop(context);
                Navigator.push(context, MaterialPageRoute(builder: (context) => const PatientStoriesScreen()));
              },
            ),
            _buildDrawerItem(
              context,
              icon: Icons.language_rounded,
              title: 'Language',
              delay: 500,
              trailing: const Text(
                'English',
                style: TextStyle(color: AppColors.primary, fontSize: 13, fontWeight: FontWeight.bold),
              ),
              onTap: () {},
            ),
            _buildDrawerItem(
              context,
              icon: Icons.article_rounded,
              title: 'Medical Blogs',
              delay: 600,
              onTap: () {
                Navigator.pop(context);
                Navigator.push(context, MaterialPageRoute(builder: (context) => const MedicalBlogsScreen()));
              },
            ),
            _buildDrawerItem(
              context,
              icon: Icons.info_rounded,
              title: 'About Us',
              delay: 700,
              onTap: () {
                Navigator.pop(context);
                Navigator.push(context, MaterialPageRoute(builder: (context) => const AboutUsScreen()));
              },
            ),
            
            const Spacer(),
            
            _buildDrawerItem(
              context,
              icon: Icons.headset_mic_rounded,
              title: 'Help & Support',
              delay: 800,
              trailing: const Icon(Icons.chevron_right, size: 18, color: AppColors.textSecondary),
              onTap: () {},
            ),
            _buildDrawerItem(
              context,
              icon: Icons.logout_rounded,
              title: 'Sign Out',
              delay: 900,
              iconColor: Colors.redAccent,
              textColor: Colors.redAccent,
              onTap: () {
                Navigator.pushReplacementNamed(context, '/');
              },
            ),
            const SizedBox(height: 24),
          ],
        ),
      ),
    );
  }

  Widget _buildDrawerItem(
    BuildContext context, {
    required IconData icon,
    required String title,
    required VoidCallback onTap,
    required int delay,
    Widget? trailing,
    Color iconColor = AppColors.primary,
    Color textColor = AppColors.textPrimary,
  }) {
    return ListTile(
      contentPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 4),
      leading: Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(
          color: iconColor.withOpacity(0.08),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Icon(icon, color: iconColor, size: 22),
      ),
      title: Text(
        title,
        style: TextStyle(
          color: textColor,
          fontSize: 16,
          fontWeight: FontWeight.w600,
        ),
      ),
      trailing: trailing,
      onTap: onTap,
    ).animate(delay: delay.ms).fadeIn().slideX(begin: -0.1, end: 0);
  }
}
