import { useParams, Link } from "react-router-dom";

function DoctorDetails() {
  const { id } = useParams();

  const doctors = [
    {
      id: 1,
      name: "Dr. Anjali Mehta",
      specialization: "Cardiologist",
      experience: "12 years experience",
      fee: 800,
      location: "Delhi",
      hospital: "Apollo Hospital",
      education: "MBBS, MD (Cardiology) - AIIMS Delhi",
      image: "/images/doc1.jpg",
      bio: "Expert in heart health and preventive cardiology with over 12 years of experience at Apollo Hospital, Delhi.",
      experienceDetails: [
        "🏫 MBBS - AIIMS Delhi",
        "🎓 MD Cardiology - AIIMS Delhi",
        "🌍 Fellowship - Cleveland Clinic, USA",
        "🏥 Senior Cardiologist - Apollo Hospital, Delhi (2013 - Present)",
        "🏥 Junior Resident - Safdarjung Hospital, Delhi (2010 - 2013)",
        "⚕️ Specializes in interventional cardiology & bypass surgery",
      ],
      awards: [
        "🏆 Best Cardiologist Award - Indian Medical Association (2020)",
        "🏆 Excellence in Cardiology - Apollo Hospitals Group (2018)",
        "🏆 Young Achiever in Medicine - AIIMS Delhi (2015)",
      ],
      research: [
        "📄 'Preventive Cardiology in Urban India' - Indian Heart Journal (2019)",
        "📄 'Minimally Invasive Bypass Surgery Outcomes' - Lancet India (2021)",
        "📄 'Hypertension Management in Young Adults' - JAMA India (2022)",
      ],
      memberships: [
        "🔖 Member - Cardiological Society of India (CSI)",
        "🔖 Fellow - American College of Cardiology (FACC)",
        "🔖 Member - Indian Medical Association (IMA)",
      ],
      languages: ["🗣️ Hindi", "🗣️ English", "🗣️ Punjabi"],
    },
    {
      id: 2,
      name: "Dr. Rahul Sharma",
      specialization: "Dermatologist",
      experience: "8 years experience",
      fee: 500,
      location: "Mumbai",
      hospital: "Fortis Hospital",
      education: "MBBS, MD (Dermatology) - KEM Mumbai",
      image: "/images/doc2.jpg",
      bio: "Specialist in skincare and laser treatments with 8 years of experience at Fortis Hospital, Mumbai.",
      experienceDetails: [
        "🏫 MBBS - KEM Hospital, Mumbai",
        "🎓 MD Dermatology - Grant Medical College, Mumbai",
        "🌍 Trained in advanced cosmetology - Singapore",
        "🏥 Consultant Dermatologist - Fortis Hospital, Mumbai (2017 - Present)",
        "🏥 Resident Doctor - Lilavati Hospital, Mumbai (2014 - 2017)",
        "⚕️ Specializes in laser treatments, acne & skin disorders",
      ],
      awards: [
        "🏆 Best Dermatologist - Fortis Healthcare Awards (2021)",
        "🏆 Innovation in Cosmetology - Skin Foundation of India (2019)",
        "🏆 Top Doctor Award - Mumbai Medical Council (2022)",
      ],
      research: [
        "📄 'Laser Treatment for Hyperpigmentation in Indian Skin' - Dermatology Times (2020)",
        "📄 'Acne Management in Tropical Climates' - Indian Journal of Dermatology (2021)",
        "📄 'Anti-aging Treatments: A Clinical Study' - Cosmetic Dermatology Journal (2022)",
      ],
      memberships: [
        "🔖 Member - Indian Association of Dermatologists (IADVL)",
        "🔖 Member - Cosmetic Dermatology Society of India",
        "🔖 Member - Indian Medical Association (IMA)",
      ],
      languages: ["🗣️ Hindi", "🗣️ English", "🗣️ Marathi"],
    },
    {
      id: 3,
      name: "Dr. Priya Kapoor",
      specialization: "Neurologist",
      experience: "15 years experience",
      fee: 900,
      location: "Bangalore",
      hospital: "Manipal Hospital",
      education: "MBBS, DM (Neurology) - Manipal University",
      image: "/images/doc3.jpg",
      bio: "Expert in brain health and nervous system disorders with 15 years of experience at Manipal Hospital, Bangalore.",
      experienceDetails: [
        "🏫 MBBS - Manipal University",
        "🎓 DM Neurology - NIMHANS, Bangalore",
        "🌍 Research Fellow - Johns Hopkins Hospital, USA",
        "🏥 Senior Neurologist - Manipal Hospital, Bangalore (2010 - Present)",
        "🏥 Consultant Neurologist - Narayana Health, Bangalore (2008 - 2010)",
        "⚕️ Specializes in epilepsy, migraines & stroke management",
      ],
      awards: [
        "🏆 Best Neurologist - Karnataka Medical Awards (2021)",
        "🏆 Excellence in Neuroscience - Manipal Hospital (2019)",
        "🏆 Outstanding Research Award - NIMHANS (2016)",
      ],
      research: [
        "📄 'Stroke Prevention in South Asian Populations' - Neurology India (2018)",
        "📄 'Epilepsy Management: New Approaches' - Brain Journal (2020)",
        "📄 'Migraine Triggers in Urban Women' - Indian Journal of Neurology (2022)",
      ],
      memberships: [
        "🔖 Member - Neurological Society of India (NSI)",
        "🔖 Fellow - American Academy of Neurology (FAAN)",
        "🔖 Member - Indian Medical Association (IMA)",
      ],
      languages: ["🗣️ Hindi", "🗣️ English", "🗣️ Kannada", "🗣️ Telugu"],
    },
    {
      id: 4,
      name: "Dr. Arjun Singh",
      specialization: "Orthopedic",
      experience: "6 years experience",
      fee: 400,
      location: "Dehradun",
      hospital: "Max Hospital",
      education: "MBBS, MS (Orthopedics) - PGI Chandigarh",
      image: "/images/doc4.jpg",
      bio: "Focuses on orthopedic surgery and sports injuries with 6 years of experience at Max Hospital, Dehradun.",
      experienceDetails: [
        "🏫 MBBS - PGI Chandigarh",
        "🎓 MS Orthopedics - PGI Chandigarh",
        "🌍 Trained in arthroscopic surgery - Germany",
        "🏥 Orthopedic Surgeon - Max Hospital, Dehradun (2019 - Present)",
        "🏥 Junior Orthopedic Surgeon - Fortis Hospital, Chandigarh (2017 - 2019)",
        "⚕️ Specializes in sports injuries, joint replacement & spine surgery",
      ],
      awards: [
        "🏆 Best Young Orthopedic Surgeon - Max Healthcare (2022)",
        "🏆 Excellence in Joint Replacement - PGI Chandigarh (2020)",
        "🏆 Sports Medicine Award - Indian Orthopedic Association (2021)",
      ],
      research: [
        "📄 'Minimally Invasive Knee Replacement in Young Patients' - Bone & Joint Journal (2021)",
        "📄 'ACL Reconstruction Outcomes in Athletes' - Sports Medicine India (2022)",
        "📄 'Spine Surgery Innovations' - Indian Journal of Orthopedics (2023)",
      ],
      memberships: [
        "🔖 Member - Indian Orthopedic Association (IOA)",
        "🔖 Member - Arthroscopy Society of India",
        "🔖 Member - Indian Medical Association (IMA)",
      ],
      languages: ["🗣️ Hindi", "🗣️ English", "🗣️ Punjabi"],
    },
  ];

  const doctor = doctors.find((d) => d.id === Number(id));

  if (!doctor) return <h2>Doctor not found!</h2>;

  return (
    <div className="doctor-profile-page">
      <div className="doctor-profile-card">

        <img src={doctor.image} alt={doctor.name} className="profile-img" />
        <h1 className="profile-name">{doctor.name}</h1>
        <h3 className="profile-specialization">{doctor.specialization}</h3>

        <div className="profile-info">
          <p>🏥 <strong>{doctor.hospital}</strong></p>
          <p>📍 {doctor.location}</p>
          <p>💼 {doctor.experience}</p>
          <p>🎓 {doctor.education}</p>
          <p>💰 Consultation Fee: <span className="profile-fee">₹{doctor.fee}</span></p>
        </div>

        <p className="profile-bio">{doctor.bio}</p>

        {/* Experience Section */}
        <div className="experience-section">
          <h3 className="experience-title">📋 Experience & Qualifications</h3>
          <ul className="experience-list">
            {doctor.experienceDetails.map((item, index) => (
              <li key={index} className="experience-item">{item}</li>
            ))}
          </ul>
        </div>

        {/* Awards Section */}
        <div className="experience-section">
          <h3 className="experience-title">🏆 Awards & Achievements</h3>
          <ul className="experience-list">
            {doctor.awards.map((item, index) => (
              <li key={index} className="experience-item">{item}</li>
            ))}
          </ul>
        </div>

        {/* Research Section */}
        <div className="experience-section">
          <h3 className="experience-title">📄 Research & Publications</h3>
          <ul className="experience-list">
            {doctor.research.map((item, index) => (
              <li key={index} className="experience-item">{item}</li>
            ))}
          </ul>
        </div>

        {/* Memberships Section */}
        <div className="experience-section">
          <h3 className="experience-title">🔖 Memberships</h3>
          <ul className="experience-list">
            {doctor.memberships.map((item, index) => (
              <li key={index} className="experience-item">{item}</li>
            ))}
          </ul>
        </div>

        {/* Languages Section */}
        <div className="experience-section">
          <h3 className="experience-title">🗣️ Languages</h3>
          <ul className="experience-list">
            {doctor.languages.map((item, index) => (
              <li key={index} className="experience-item">{item}</li>
            ))}
          </ul>
        </div>

        <div className="profile-buttons">
          <Link to="/">
            <button className="button-outline">Back to List</button>
          </Link>
          <Link to={`/book/${doctor.id}`}>
            <button className="button-primary">Book Now</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default DoctorDetails;