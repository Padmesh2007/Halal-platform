class HospitalModel {

  final String id;

  final String name;

  final String city;

  final String country;

  final String bannerImage;

  final String approvalStatus;

  HospitalModel({

    required this.id,

    required this.name,

    required this.city,

    required this.country,

    required this.bannerImage,

    required this.approvalStatus,
  });

  factory HospitalModel.fromJson(
    Map<String, dynamic> json,
  ) {

    return HospitalModel(

      id:
          json["_id"] ?? "",

      name:
          json["name"] ?? "Hospital",

      city:
          json["city"] ?? "",

      country:
          json["country"] ?? "",

      bannerImage:
          json["bannerImage"] ??

          "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",

      approvalStatus:
          json["approvalStatus"] ??
              "pending",
    );
  }
}