import 'package:flutter/material.dart';
import '../theme.dart';

class PatientStoriesScreen extends StatelessWidget {
  const PatientStoriesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios, size: 20),
          onPressed: () => Navigator.maybePop(context),
        ),
        title: const Text('Patient Stories'),
        actions: [
          IconButton(icon: const Icon(Icons.search), onPressed: () {}),
        ],
      ),
      body: Column(
        children: [
          // Filter Chips
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Row(
              children: [
                _buildFilterChip('All Stories', true),
                const SizedBox(width: 8),
                _buildFilterChip('Cardiac', false),
                const SizedBox(width: 8),
                _buildFilterChip('Orthopedic', false),
              ],
            ),
          ),
          
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                // Featured Story
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Column(
                    children: [
                      ClipRRect(
                        borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                        child: Stack(
                          children: [
                            Image.asset('assets/images/patient_sarah.png', height: 200, width: double.infinity, fit: BoxFit.cover),
                            Positioned(
                              top: 12,
                              left: 12,
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                decoration: BoxDecoration(color: Colors.white.withOpacity(0.9), borderRadius: BorderRadius.circular(4)),
                                child: const Row(
                                  children: [
                                    Icon(Icons.star, color: AppColors.secondary, size: 12),
                                    SizedBox(width: 4),
                                    Text('Featured Journey', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                                  ],
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                      Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                const Text('Sarah from Kenya', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                  decoration: BoxDecoration(color: Colors.green[50], borderRadius: BorderRadius.circular(4)),
                                  child: const Text('SUCCESS', style: TextStyle(color: Colors.green, fontSize: 10, fontWeight: FontWeight.bold)),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            const Row(
                              children: [
                                Icon(Icons.location_on, size: 12, color: AppColors.textSecondary),
                                SizedBox(width: 4),
                                Text('Nairobi • Cardiac Surgery', style: TextStyle(color: AppColors.textSecondary, fontSize: 12)),
                              ],
                            ),
                            const SizedBox(height: 12),
                            const Text(
                              '"The medical care in India was beyond my expectations. From arrival to surgery, the coordination was seamless. I felt supported every step of the way."',
                              style: TextStyle(fontStyle: FontStyle.italic, color: AppColors.textPrimary, height: 1.4),
                            ),
                            const SizedBox(height: 16),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    _buildAvatarStack(),
                                    const SizedBox(width: 8),
                                    const Text('+3 others', style: TextStyle(fontSize: 10, color: AppColors.textSecondary)),
                                  ],
                                ),
                                ElevatedButton(
                                  onPressed: () {},
                                  style: ElevatedButton.styleFrom(
                                    padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 0),
                                    minimumSize: const Size(0, 40),
                                  ),
                                  child: const Text('Read Full Story', style: TextStyle(fontSize: 12)),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                
                const SizedBox(height: 24),
                _buildSmallStoryCard('Michael from USA', 'Hip Replacement', 'February 2024'),
                const SizedBox(height: 16),
                _buildSmallStoryCard('Elena from Russia', 'Oncology Treatment', 'November 2023'),
                const SizedBox(height: 16),
                _buildSmallStoryCard('David from UK', 'Dental Implants', 'March 2024'),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterChip(String label, bool isSelected) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      decoration: BoxDecoration(
        color: isSelected ? AppColors.primary : Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: isSelected ? AppColors.primary : AppColors.border),
      ),
      child: Text(
        label,
        style: TextStyle(color: isSelected ? Colors.white : AppColors.textPrimary, fontSize: 13, fontWeight: FontWeight.w500),
      ),
    );
  }

  Widget _buildSmallStoryCard(String name, String treatment, String date) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          const CircleAvatar(radius: 24, backgroundImage: AssetImage('assets/images/patient_john.png')),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(fontWeight: FontWeight.bold)),
                Text(treatment, style: const TextStyle(color: AppColors.primary, fontSize: 12)),
                const SizedBox(height: 2),
                Row(
                  children: [
                    const Icon(Icons.calendar_today, size: 10, color: AppColors.textSecondary),
                    const SizedBox(width: 4),
                    Text(date, style: const TextStyle(color: AppColors.textSecondary, fontSize: 10)),
                  ],
                ),
              ],
            ),
          ),
          const Icon(Icons.chevron_right, color: AppColors.textSecondary),
        ],
      ),
    );
  }

  Widget _buildAvatarStack() {
    return SizedBox(
      width: 40,
      height: 20,
      child: Stack(
        children: [
          Positioned(left: 0, child: CircleAvatar(radius: 10, backgroundColor: Colors.blue[100])),
          Positioned(left: 10, child: CircleAvatar(radius: 10, backgroundColor: Colors.green[100])),
          Positioned(left: 20, child: CircleAvatar(radius: 10, backgroundColor: Colors.orange[100])),
        ],
      ),
    );
  }
}
