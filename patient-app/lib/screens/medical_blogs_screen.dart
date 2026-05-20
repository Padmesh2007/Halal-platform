import 'package:flutter/material.dart';
import '../theme.dart';

class MedicalBlogsScreen extends StatelessWidget {
  const MedicalBlogsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios, size: 20),
          onPressed: () => Navigator.maybePop(context),
        ),
        title: const Text('Medical Blogs'),
        actions: [
          IconButton(icon: const Icon(Icons.search), onPressed: () {}),
        ],
      ),
      body: Column(
        children: [
          // Category Chips
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Row(
              children: [
                _buildFilterChip('All Blogs', true),
                const SizedBox(width: 8),
                _buildFilterChip('Travel Guide', false),
                const SizedBox(width: 8),
                _buildFilterChip('Costs', false),
                const SizedBox(width: 8),
                _buildFilterChip('Patient Stories', false),
              ],
            ),
          ),

          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                // Featured Blog
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      ClipRRect(
                        borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                        child: Image.asset('assets/images/blog_tourism.png', height: 180, width: double.infinity, fit: BoxFit.cover),
                      ),
                      Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text('FEATURED STORY', style: TextStyle(color: AppColors.primary, fontSize: 10, fontWeight: FontWeight.bold)),
                                Icon(Icons.bookmark_border, size: 18, color: AppColors.primary),
                              ],
                            ),
                            const SizedBox(height: 8),
                            const Text(
                              'Why India is a Global Medical Tourism Hub',
                              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                            ),
                            const SizedBox(height: 8),
                            const Text(
                              'Discover why thousands of patients choose India for world-class healthcare, affordable treatment costs, an...',
                              style: TextStyle(color: AppColors.textSecondary, fontSize: 13, height: 1.4),
                            ),
                            const SizedBox(height: 16),
                            Row(
                              children: [
                                const CircleAvatar(radius: 12, backgroundImage: AssetImage('assets/images/doctor_welcome.png')),
                                const SizedBox(width: 8),
                                const Text('Dr. Aman Gupta • 5 min read', style: TextStyle(fontSize: 11, color: AppColors.textSecondary)),
                                const Spacer(),
                                ElevatedButton(
                                  onPressed: () {},
                                  style: ElevatedButton.styleFrom(
                                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 0),
                                    minimumSize: const Size(0, 36),
                                  ),
                                  child: const Text('Read More', style: TextStyle(fontSize: 11)),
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
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Latest Articles', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    TextButton(onPressed: () {}, child: const Text('View All', style: TextStyle(fontSize: 12))),
                  ],
                ),

                _buildLatestArticle(
                  'HOSPITALS',
                  'Top 5 Cardiac Surgeons in Delhi for 2024',
                  '8 HOURS AGO • 4 MIN READ',
                  'assets/images/doctor_welcome.png',
                ),
                const SizedBox(height: 16),
                _buildLatestArticle(
                  'WELLNESS',
                  'Post-Surgery Wellness: Exploring Ayurveda',
                  'YESTERDAY • 6 MIN READ',
                  'assets/images/hospital_apollo.png',
                ),
                const SizedBox(height: 16),
                _buildLatestArticle(
                  'VISA INFO',
                  'How to apply for an Indian E-Medical Visa',
                  '2 DAYS AGO • 3 MIN READ',
                  'assets/images/blog_tourism.png',
                ),
                const SizedBox(height: 16),
                _buildLatestArticle(
                  'TREATMENT COSTS',
                  'Hip Replacement Cost Comparison: 2024',
                  '3 DAYS AGO • 10 MIN READ',
                  'assets/images/logo.png',
                ),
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
        style: TextStyle(color: isSelected ? Colors.white : AppColors.textPrimary, fontSize: 12, fontWeight: FontWeight.w500),
      ),
    );
  }

  Widget _buildLatestArticle(String category, String title, String meta, String image) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(category, style: const TextStyle(color: AppColors.primary, fontSize: 9, fontWeight: FontWeight.bold)),
                const SizedBox(height: 4),
                Text(
                  title,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 8),
                Text(meta, style: const TextStyle(color: AppColors.textSecondary, fontSize: 9)),
              ],
            ),
          ),
          const SizedBox(width: 12),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(image, width: 80, height: 60, fit: BoxFit.cover),
          ),
        ],
      ),
    );
  }
}
