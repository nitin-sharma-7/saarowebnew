/**
 * @typedef {Object} SurgeryDetails
 * @property {string} diseaseName
 * @property {string} surgeryName
 * @property {string} duration
 * @property {string} treatedBy
 */
/**
 * @typedef {Object} Surgery
 * @property {string} key
 * @property {string} slug
 * @property {string} title
 * @property {string} description
 * @property {string} phone
 * @property {string} conditionTitle
 * @property {string[]} descriptionPoints
 * @property {string=} infoImage
 * @property {string=} normalImage
 * @property {string=} conditionImage
 * @property {string} normalLabel
 * @property {string} conditionLabel
 * @property {SurgeryDetails} details
 * @property {{color:string,text:string,img:string}[]} benefits
 * @property {string[]} benefitsList
 * @property {string=} faqHighlightImage
 * @property {string=} beforeImage
 * @property {string=} afterImage
 * @property {Object[]} recoveryStages
 */
/** @type {Surgery[]} */
export const surgeryData = [
  {
    key: "Fistula",
    slug: "fistula-surgery",
    title: "Fistula Treatment – Laser Surgery Procedure & Operation Benefits",
    recoveryStages: [
      {
        title: "Immediately After Surgery",
        description: "Mild discomfort and swelling is normal. You'll be monitored in recovery for 1-2 hours.",
        duration: "0-6 hours"
      },
      {
        title: "First 24 Hours",
        description: "Rest is crucial. You may experience some bleeding with bowel movements.",
        duration: "Day 1"
      },
      {
        title: "First Week",
        description: "Gradually increase activity. Follow dietary recommendations to avoid constipation.",
        duration: "Days 2-7"
      },
      {
        title: "Full Recovery",
        description: "Most patients resume normal activities with complete healing of the surgical area.",
        duration: "2-4 weeks"
      }
    ],
    description:
      "Fistula is a medical condition where an abnormal connection forms between two organs or structures in the body. It can occur in various parts of the body, including the anus, vagina, or urinary tract. Modern laser treatments ensure quick recovery and high success rates.",
    phone: "+91 87086478089",
    // Overview block
    conditionTitle: "Fistula",
    beforeImage: "/surgery/fistula/before.jpg",
    afterImage: "/surgery/fistula/after.jpg",
    descriptionPoints: [
      "Piles, also known as hemorrhoids, are swollen veins in the anus and lower rectum. They can occur internally, inside the rectum, or externally, around the external opening of the anus.Piles can affect people of all ages and genders. However, according to global medical reports, people between 50 and 60 years are more likely to suffer from piles.Piles is generally not a serious medical condition and can be treated with lifestyle changes and home remedies, like increasing fiber intake, drinking plenty of water, practicing good hygiene, using over-the-counter creams or ointments, and avoiding straining during bowel movements. However, in more severe cases, surgical procedures may be required.",
    ],
    infoImage: "/surgery/fistula/fistulaLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/banners/hero-3.png",
    faqHighlightImage: "/surgery/fistula/operation-stomach.png",
    normalLabel: "NORMAL",
    conditionLabel: "FISTULA",
    details: {
      diseaseName: "Fistula",
      surgeryName: "Laser Fistulaectomy",
      duration: "15 to 20 Minutes",
      treatedBy: "General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Free Consultation", img: "/icons/freeconsult.png" },
      { color: "bg-green-500", text: "Zero cost EMI", img: "/banners/zerocostemi.png" },
      { color: "bg-blue-600", text: "USFDA approved procedure", img: "/icons/award.png" },
      { color: "bg-red-400", text: "Support in Insurance claim", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "Free cab facility", img: "/icons/freecab.png" },
    ],
    benefitsList: [
      '95%+ Permanent Relief Rate',
      'Quick Recovery',
      'Pain-Free & Stitch-Free',
      'Insurance Covered',
    ]
  },
  {
    key: "lipoma",
    slug: "lipoma",
    title: "Lipoma Surgery – Safe & Painless",
    description:
      "Lipoma is a surgical procedure to remove the foreskin from the penis. Laser circumcision is painless, quick, and ensures minimal recovery time.",
    phone: "+91 9801234567",
    conditionTitle: "Lipoma",
    descriptionPoints: [
      "Lipoma involves the surgical removal of the foreskin covering the tip of the penis. It may be recommended for medical conditions like phimosis, recurrent infections, or personal/religious reasons.",
      "Laser circumcision is minimally invasive with quicker recovery and fewer complications compared to traditional methods.",
    ],
    infoImage: "/surgery/lipoma/lipomaLogo.png",
    normalImage: "/cards/p21.png",
    conditionImage: "/cards/p21.png",
    normalLabel: "NORMAL",
    conditionLabel: "LIPOMA",
    details: {
      diseaseName: "Lipoma",
      surgeryName: "Lipoma Excision",
      duration: "10 to 20 Minutes",
      treatedBy: "General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-green-500", text: "Minimal Pain", img: "/icons/heart.png" },
      { color: "bg-blue-600", text: "Advanced Laser", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "Post-surgery care", img: "/icons/heart.png" },
    ],
    faqHighlightImage: "/banners/caller.png",
    benefitsList: [
      'Painless Laser Procedure',
      'Same Day Discharge',
      'No Stitches Required',
      'Quick Recovery in 24-48 hrs',
      'Insurance Covered',
    ]
  },
  {
    key: "hernia",
    slug: "hernia-surgery",
    title: "Hernia Surgery – Laparoscopic & Open Procedure",
    description:
      "Hernia surgery involves repairing a defect in the abdominal wall. Laparoscopic techniques ensure minimal scarring, less pain, and faster recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Hernia",
    descriptionPoints: [
      "A hernia occurs when an internal organ or tissue pushes through a weak spot in the muscle or surrounding tissue wall, often in the abdomen.",
      "Common types include inguinal, femoral, umbilical, and incisional hernias. Symptoms may include a visible bulge, discomfort, or pain, especially during lifting or coughing.",
      "Surgery is often recommended to prevent complications such as strangulation.",
    ],
    infoImage: "/surgery/hernia/herniaLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/hernia.png",
    normalLabel: "NORMAL",
    conditionLabel: "HERNIA",
    beforeImage: "/surgery/hernia/before.jpg",
    afterImage: "/surgery/hernia/after.jpg",
    recoveryStages: [
      {
        title: "First 24 Hours",
        description: "Restrict activity, manage pain with prescribed medication",
        duration: "Day 1"
      },
      {
        title: "First Week",
        description: "Light walking encouraged, avoid lifting",
        duration: "Days 2-7"
      },
      {
        title: "Full Recovery",
        description: "Gradual return to normal activities",
        duration: "4-6 weeks"
      }
    ],
    details: {
      diseaseName: "Hernia",
      surgeryName: "Laparoscopic Hernioplasty",
      duration: "30 to 60 Minutes",
      treatedBy: "General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-green-500", text: "Zero Recurrence", img: "/icons/heart.png" },
      { color: "bg-blue-600", text: "Advanced Mesh Repair", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Cashless Insurance", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    faqHighlightImage: "/hernia.png",
    benefitsList: [
      'Minimally Invasive Surgery',
      'Quick Recovery in 2-3 Days',
      'High Success Rate',
      'Insurance Covered',
    ]
  },
  {
    key: "gallstone",
    slug: "gallstone-surgery",
    title: "Gallstone Surgery – Laparoscopic Cholecystectomy",
    description:
      "Gallstone removal surgery is a common procedure to treat gallstones causing pain or complications. Laparoscopic techniques ensure minimal scarring and quick recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Gallstones",
    descriptionPoints: [
      "Gallstones are hardened deposits of digestive fluid that can form in your gallbladder. They can range in size from a grain of sand to a golf ball.",
      "Symptoms include sudden and intensifying pain in the upper right portion of your abdomen, back pain between your shoulder blades, and pain in your right shoulder.",
      "Laparoscopic cholecystectomy is the most common treatment, involving small incisions and a camera to guide the surgery."
    ],
    infoImage: "/surgery/gallstones/gallstoneLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/cards/card2.png",
    normalLabel: "NORMAL",
    conditionLabel: "GALLSTONES",
    beforeImage: "/surgery/gallstone/before.jpg",
    afterImage: "/surgery/gallstone/after.jpg",
    recoveryStages: [
      {
        title: "Hospital Stay",
        description: "Typically 1-2 days post-surgery",
        duration: "0-48 hours"
      },
      {
        title: "Initial Recovery",
        description: "Low-fat diet, light activity",
        duration: "1-2 weeks"
      },
      {
        title: "Full Recovery",
        description: "Return to normal diet and activities",
        duration: "4-6 weeks"
      }
    ],
    details: {
      diseaseName: "Gallstones",
      surgeryName: "Laparoscopic Cholecystectomy",
      duration: "30 to 90 Minutes",
      treatedBy: "General Surgeon"
    },
    benefits: [
      { color: "bg-yellow-400", text: "Minimally Invasive", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" }
    ],
    faqHighlightImage: "/cards/card2.png",
    benefitsList: [
      'Minimal Scarring',
      'High Success Rate',
      'Quick Recovery in 2-3 Days',
      'Insurance Covered'
    ]
  },
  {
    key: "varicose",
    slug: "varicose-veins",
    title: "Varicose Veins Treatment – Laser & Surgical Options",
    description:
      "Varicose veins are swollen, twisted veins that can cause pain and discomfort. Modern treatments include laser therapy and minimally invasive procedures.",
    phone: "+91 9876543210",
    conditionTitle: "Varicose Veins",
    descriptionPoints: [
      "Varicose veins are enlarged, swollen, and twisting veins, often appearing blue or dark purple. They occur when faulty valves in the veins allow blood to flow in the wrong direction.",
      "Symptoms include aching pain, heaviness, swelling, and itching around the veins. Severe cases can lead to skin changes and ulcers.",
      "Treatment options include laser therapy, sclerotherapy, and surgical removal depending on severity."
    ],
    infoImage: "/surgery/varicose-veins/varicoseLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "VARICOSE VEINS",
    beforeImage: "/surgery/varicose/before.jpg",
    afterImage: "/surgery/varicose/after.jpg",
    recoveryStages: [
      {
        title: "Immediate Post-Op",
        description: "Compression stockings, limited standing",
        duration: "0-3 days"
      },
      {
        title: "Healing Phase",
        description: "Gradual increase in activity",
        duration: "1-2 weeks"
      },
      {
        title: "Final Results",
        description: "Full healing and visible results",
        duration: "4-6 weeks"
      }
    ],
    details: {
      diseaseName: "Varicose Veins",
      surgeryName: "Endovenous Laser Treatment",
      duration: "30 to 60 Minutes",
      treatedBy: "Vascular Surgeon"
    },
    benefits: [
      { color: "bg-yellow-400", text: "Minimal Discomfort", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "No Hospital Stay", img: "/icons/cal.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" }
    ],
    faqHighlightImage: "/icons/heart.png",
    benefitsList: [
      'Non-Surgical Options Available',
      'Immediate Relief from Symptoms',
      'Minimal Downtime',
      'Insurance Covered'
    ]
  },
  {
    key: "appendix",
    slug: "appendix-surgery",
    title: "Appendix Surgery – Laparoscopic Appendectomy",
    description:
      "Appendectomy is the surgical removal of the appendix, typically performed as an emergency procedure for appendicitis. Laparoscopic techniques ensure quick recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Appendicitis",
    descriptionPoints: [
      "Appendicitis is an inflammation of the appendix, a finger-shaped pouch that projects from your colon on the lower right side of your abdomen.",
      "Symptoms include sudden pain that begins around the navel and shifts to the lower right abdomen, nausea, vomiting, and fever.",
      "An appendectomy is typically performed as an emergency procedure to prevent the appendix from rupturing."
    ],
    infoImage: "/surgery/appendix/appendixLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/cards/p3.png",
    normalLabel: "NORMAL",
    conditionLabel: "APPENDICITIS",
    beforeImage: "/surgery/appendix/before.jpg",
    afterImage: "/surgery/appendix/after.jpg",
    recoveryStages: [
      {
        title: "Hospital Recovery",
        description: "IV fluids, pain management",
        duration: "1-3 days"
      },
      {
        title: "At Home Care",
        description: "Incision care, light activity",
        duration: "1-2 weeks"
      },
      {
        title: "Full Recovery",
        description: "Return to normal activities",
        duration: "4-6 weeks"
      }
    ],
    details: {
      diseaseName: "Appendicitis",
      surgeryName: "Laparoscopic Appendectomy",
      duration: "30 to 60 Minutes",
      treatedBy: "General Surgeon"
    },
    benefits: [
      { color: "bg-yellow-400", text: "Emergency Care", img: "/icons/phone.png" },
      { color: "bg-green-500", text: "Minimally Invasive", img: "/icons/list.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" }
    ],
    faqHighlightImage: "/cards/p3.png",
    benefitsList: [
      'Same Day Surgery',
      'Minimal Scarring',
      'Quick Recovery in 2-3 Days',
      'Insurance Covered'
    ]
  },
  // --- Added minimal entries to support View All and detail pages ---
  {
    key: "vaginal_tightening",
    slug: "vaginal-tightening",
    title: "Vaginal Tightening – Laser & Surgical",
    description: "Treat laxity and related symptoms with modern laser or surgical tightening.",
    phone: "+91 9876543210",
    conditionTitle: "Vaginal Tightening",
    descriptionPoints: [
      "Minimally invasive options are available depending on the indication and severity.",
    ],
    infoImage: "/surgery/vaginal-tightening/vaginalLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "TREATMENT",
    details: {
      diseaseName: "Vaginal Laxity",
      surgeryName: "Laser / Perineoplasty",
      duration: "20 to 45 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Minimally Invasive", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Day-care", img: "/icons/cal.png" },
      { color: "bg-red-400", text: "Confidential Care", img: "/icons/heart.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Low Downtime", "Safe & Effective", "Expert Care", "Insurance Covered"],
  },
  {
    key: "uterus_removal",
    slug: "uterus-removal",
    title: "Uterus Removal (Hysterectomy)",
    description: "Hysterectomy performed laparoscopically or open based on indication.",
    phone: "+91 9876543210",
    conditionTitle: "Uterus Removal",
    descriptionPoints: ["Removes uterus to treat conditions like fibroids or heavy bleeding."],
    infoImage: "/surgery/uterus-removal/uterusLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "HYSTERECTOMY",
    details: {
      diseaseName: "Various Gynecological Conditions",
      surgeryName: "Hysterectomy",
      duration: "60 to 120 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Experienced Team", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Cashless Option", img: "/icons/insuranceclaim.png" },
      { color: "bg-blue-600", text: "Advanced OT", img: "/icons/list.png" },
      { color: "bg-red-400", text: "24/7 Care", img: "/icons/phone.png" },
      { color: "bg-pink-400", text: "Quick Admission", img: "/icons/cal.png" },
    ],
    benefitsList: ["Comprehensive Care", "Insurance Covered", "Post-op Follow-up"],
  },
  {
    key: "knee_replacement",
    slug: "knee-replacement",
    title: "Knee Replacement – TKR",
    description: "Total or partial knee replacement to relieve pain and restore function.",
    phone: "+91 9876543210",
    conditionTitle: "Knee Replacement",
    descriptionPoints: ["Indicated for severe arthritis or joint damage."],
    infoImage: "/surgery/knee-replacement/kneeLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "TKR",
    details: {
      diseaseName: "Knee Osteoarthritis",
      surgeryName: "Total Knee Replacement",
      duration: "60 to 120 Minutes",
      treatedBy: "Orthopedic Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Pain Relief", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Improved Mobility", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Rehab Support", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Long-term Relief", "Faster Recovery", "Insurance Covered"],
  },
  {
    key: "fissure",
    slug: "fissure",
    title: "Fissure Treatment – Laser Sphincterotomy",
    description: "Treat anal fissure with medications or laser sphincterotomy for chronic cases.",
    phone: "+91 9876543210",
    conditionTitle: "Fissure",
    descriptionPoints: ["Painful tear in the anal lining; laser options available for chronic cases."],
    infoImage: "/surgery/fissure/fissureLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "FISSURE",
    details: {
      diseaseName: "Anal Fissure",
      surgeryName: "LIS / Laser",
      duration: "15 to 30 Minutes",
      treatedBy: "General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Pain Relief", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Quick Procedure", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Day-care", img: "/icons/cal.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Fast Relief", "Minimal Pain", "Quick Recovery", "Insurance Covered"],
  },
  {
    key: "breast_lump",
    slug: "breast-lump",
    title: "Breast Lump – Evaluation & Excision",
    description: "Assessment and removal of benign lumps with cosmetic consideration.",
    phone: "+91 9876543210",
    conditionTitle: "Breast Lump",
    descriptionPoints: ["Often benign; excision when indicated after evaluation."],
    infoImage: "/surgery/breast-lump/breastLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "LUMP",
    details: {
      diseaseName: "Breast Lump (Benign)",
      surgeryName: "Lumpectomy",
      duration: "20 to 60 Minutes",
      treatedBy: "General Surgeon / Onco Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Cosmetic Care", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Expert Team", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Day-care Possible", "Minimal Scar", "Guided Care", "Insurance Covered"],
  },
  {
    key: "hydrocele",
    slug: "hydrocele",
    title: "Hydrocele Surgery – Hydrocelectomy",
    description: "Safe and effective hydrocele correction with quick recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Hydrocele",
    descriptionPoints: ["Fluid around the testicle causing swelling; surgery is definitive."],
    infoImage: "/surgery/hydrocele/hydroceleLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "HYDROCELE",
    details: {
      diseaseName: "Hydrocele",
      surgeryName: "Hydrocelectomy",
      duration: "30 to 60 Minutes",
      treatedBy: "Urologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Minimal Pain", img: "/icons/heart.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Low Downtime", "Comfort Focus", "Insurance Covered"],
  },
  {
    key: "weight_loss_surgery",
    slug: "weight-loss-surgery",
    title: "Weight Loss Surgery – Bariatric Procedures",
    description: "Bariatric surgery options for sustained weight loss under expert care.",
    phone: "+91 9876543210",
    conditionTitle: "Weight Loss Surgery",
    descriptionPoints: ["Includes sleeve gastrectomy and gastric bypass based on need."],
    infoImage: "/surgery/weight-loss-surgery/weightLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "BARIATRIC",
    details: {
      diseaseName: "Morbid Obesity",
      surgeryName: "Bariatric Surgery",
      duration: "90 to 180 Minutes",
      treatedBy: "Bariatric Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Specialist Team", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Metabolic Benefits", img: "/icons/heart.png" },
      { color: "bg-blue-600", text: "Nutrition Support", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Sustained Loss", "Comorbidity Control", "Dedicated Follow-up", "Insurance Covered"],
  },
  {
    key: "acl_tear",
    slug: "acl-tear",
    title: "ACL Tear – Arthroscopic Reconstruction",
    description: "Arthroscopic ACL reconstruction to restore knee stability.",
    phone: "+91 9876543210",
    conditionTitle: "ACL Tear",
    descriptionPoints: ["Sports injury causing instability; treated with arthroscopy."],
    infoImage: "/surgery/acl-tear/aclLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "ACL",
    details: {
      diseaseName: "ACL Rupture",
      surgeryName: "ACL Reconstruction",
      duration: "60 to 90 Minutes",
      treatedBy: "Orthopedic Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Arthroscopic", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Quick Rehab", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Return to Sport", img: "/icons/award.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Stability", "Minimally Invasive", "Faster Recovery", "Insurance Covered"],
  },
  {
    key: "sinus",
    slug: "sinus",
    title: "Sinus Surgery – FESS",
    description: "Functional endoscopic sinus surgery for chronic sinusitis.",
    phone: "+91 9876543210",
    conditionTitle: "Sinus",
    descriptionPoints: ["Improves drainage and reduces infections in chronic cases."],
    infoImage: "/surgery/sinus/sinusLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "FESS",
    details: {
      diseaseName: "Chronic Sinusitis",
      surgeryName: "FESS",
      duration: "45 to 90 Minutes",
      treatedBy: "ENT Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Endoscopic", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Breathing Relief", img: "/icons/heart.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Less Congestion", "Fewer Infections", "Day-care", "Insurance Covered"],
  },
  {
    key: "revirginization",
    slug: "revirginization",
    title: "Revirginization – Hymenoplasty",
    description: "Confidential hymen repair performed by experts.",
    phone: "+91 9876543210",
    conditionTitle: "Revirginization",
    descriptionPoints: ["Short day-care cosmetic procedure."],
    infoImage: "/surgery/revirginization/revirginizationLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "HYMENOPLASTY",
    details: {
      diseaseName: "—",
      surgeryName: "Hymenoplasty",
      duration: "20 to 40 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Confidential Care", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Day-care", img: "/icons/cal.png" },
      { color: "bg-red-400", text: "Expert Team", img: "/icons/award.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Safe", "Private", "Fast", "Insurance Covered"],
  },
  {
    key: "liposuction",
    slug: "liposuction",
    title: "Liposuction – Body Contouring",
    description: "Targeted fat removal for shaping and contouring.",
    phone: "+91 9876543210",
    conditionTitle: "Liposuction",
    descriptionPoints: ["Cosmetic body contouring; not a weight-loss substitute."],
    infoImage: "/surgery/liposuction/liposuctionLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "LIPO",
    details: {
      diseaseName: "Localized Adiposity",
      surgeryName: "Liposuction",
      duration: "60 to 180 Minutes",
      treatedBy: "Plastic Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Shaping", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Day-care Possible", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Expert Care", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance (Selective)", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "Post-op Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Contouring", "Experienced Team", "Guided Recovery", "Insurance Covered"],
  },
  {
    key: "septoplasty",
    slug: "septoplasty",
    title: "Septoplasty – Deviated Septum Correction",
    description: "Correct deviated nasal septum to improve airflow and reduce sinus issues.",
    phone: "+91 9876543210",
    conditionTitle: "Septoplasty",
    descriptionPoints: ["Straightens nasal septum; often day-care."],
    infoImage: "/surgery/septoplasty/septoplastyLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "SEPTOPLASTY",
    details: {
      diseaseName: "DNS",
      surgeryName: "Septoplasty",
      duration: "45 to 90 Minutes",
      treatedBy: "ENT Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Better Breathing", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Endoscopic", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Airflow Relief", "Day-care", "Low Pain", "Insurance Covered"],
  },
  {
    key: "fibroids",
    slug: "fibroids",
    title: "Fibroids – Myomectomy / Hysterectomy",
    description: "Treat symptomatic uterine fibroids with uterus-preserving or removal options.",
    phone: "+91 9876543210",
    conditionTitle: "Fibroids",
    descriptionPoints: ["Heavy bleeding or pressure symptoms may need surgery."],
    infoImage: "/surgery/fibroids/fibroidsLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "FIBROIDS",
    details: {
      diseaseName: "Uterine Fibroids",
      surgeryName: "Myomectomy / Hysterectomy",
      duration: "60 to 180 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Fertility-sparing Options", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Advanced OT", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Symptom Relief", "Faster Recovery", "Insurance Covered"],
  },
  {
    key: "spinal_surgery",
    slug: "spinal-surgery",
    title: "Spinal Surgery – Minimally Invasive Options",
    description: "Treatment for disc problems and spinal instability by spine specialists.",
    phone: "+91 9876543210",
    conditionTitle: "Spinal Surgery",
    descriptionPoints: ["From microdiscectomy to fusion depending on condition."],
    infoImage: "/surgery/spinal-surgery/spinalLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "SPINE",
    details: {
      diseaseName: "Spinal Disorders",
      surgeryName: "Varies",
      duration: "60 to 240 Minutes",
      treatedBy: "Neurosurgeon / Orthopedic Spine",
    },
    benefits: [
      { color: "bg-yellow-400", text: "MIS Options", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Pain Relief", img: "/icons/heart.png" },
      { color: "bg-blue-600", text: "Rehab Support", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Specialist Care", "Improved Function", "Guided Rehab", "Insurance Covered"],
  },
  {
    key: "hip_replacement",
    slug: "hip-replacement",
    title: "Hip Replacement – THR",
    description: "Total hip replacement to relieve pain and restore mobility.",
    phone: "+91 9876543210",
    conditionTitle: "Hip Replacement",
    descriptionPoints: ["Indicated for severe arthritis, fractures, or AVN."],
    infoImage: "/surgery/hip-replacement/hipLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "THR",
    details: {
      diseaseName: "Hip Osteoarthritis / AVN",
      surgeryName: "Total Hip Replacement",
      duration: "60 to 120 Minutes",
      treatedBy: "Orthopedic Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Pain Relief", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Improved Mobility", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Rehab Support", img: "/icons/list.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Long-term Relief", "Guided Recovery", "Cashless Available"],
  },
  {
    key: "hysteroscopy",
    slug: "hysteroscopy",
    title: "Hysteroscopy – Diagnostic & Operative",
    description: "Endoscopic procedure to diagnose and treat uterine issues.",
    phone: "+91 9876543210",
    conditionTitle: "Hysteroscopy",
    descriptionPoints: ["Day-care endoscopic uterine procedure."],
    infoImage: "/surgery/hysteroscopy/hysteroscopyLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "HYSTEROSCOPY",
    details: {
      diseaseName: "Intrauterine Pathologies",
      surgeryName: "Hysteroscopy",
      duration: "15 to 45 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Minimally Invasive", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-blue-600", text: "Day-care", img: "/icons/cal.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Fast", "Safe", "Precise"],
  },
  {
    key: "piles",
    slug: "piles-surgery",
    title: "Piles Surgery in {city} – Laser Hemorrhoid Treatment",
    description: "Get advanced, minimally invasive piles treatment in {city} with faster recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Piles",
    descriptionPoints: [
      "Piles (hemorrhoids) are swollen veins in the rectum/anus causing pain, bleeding, and discomfort.",
      "Laser treatment offers quick recovery and minimal pain in {city}.",
    ],
    infoImage: "/surgery/piles/piles.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "PILES",
    details: {
      diseaseName: "Piles (Hemorrhoids)",
      surgeryName: "Laser Hemorrhoidectomy",
      duration: "15 to 30 Minutes",
      treatedBy: "General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Painless Laser", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: [
      "Minimal Pain",
      "Fast Recovery",
      "Cashless Available",
    ],
  },
  {
    key: "circumcision",
    slug: "circumcision",
    title: "Circumcision in {city} – Safe Day-care",
    description: "Laser/stapler circumcision in {city} by expert urologists.",
    phone: "+91 9876543210",
    conditionTitle: "Circumcision",
    descriptionPoints: [
      "Removal of foreskin for medical, hygienic, or personal reasons.",
      "Modern techniques ensure minimal pain and quick recovery in {city}.",
    ],
    infoImage: "/misc/peni.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/icons/heart.png",
    normalLabel: "NORMAL",
    conditionLabel: "CIRCUMCISION",
    details: {
      diseaseName: "—",
      surgeryName: "Laser/Stapler Circumcision",
      duration: "10 to 20 Minutes",
      treatedBy: "Urologist / General Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Painless Laser", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Post-op Care", img: "/icons/heart.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: [
      "Minimal Pain",
      "Quick Healing",
      "Day-care Procedure",
    ],
  },
  // --- Added entries to ensure detail pages render for these surgeries ---
  {
    key: "cataract",
    slug: "cataract",
    title: "Cataract Surgery in {city} – Phaco / MICS",
    description: "Get painless, stitchless cataract surgery in {city} using advanced phaco or MICS techniques.",
    phone: "+91 9876543210",
    conditionTitle: "Cataract",
    descriptionPoints: [
      "Clouding of the eye's natural lens causing blurred vision; treated with lens replacement.",
    ],
    infoImage: "/surgery/cataract/cataractLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/surgery/cataract/cataractLogo.png",
    normalLabel: "NORMAL",
    conditionLabel: "CATARACT",
    details: {
      diseaseName: "Cataract",
      surgeryName: "Phacoemulsification / MICS",
      duration: "10 to 20 Minutes",
      treatedBy: "Ophthalmologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Painless & Stitchless", img: "/icons/heart.png" },
      { color: "bg-green-500", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Clear Vision", "Minimal Downtime", "Cashless Available"],
  },
  {
    key: "gynecomastia",
    slug: "gynecomastia",
    title: "Gynecomastia Surgery in {city} – Male Chest Reduction",
    description: "Safe gynecomastia correction in {city} with liposuction and gland excision for a contoured chest.",
    phone: "+91 9876543210",
    conditionTitle: "Gynecomastia",
    descriptionPoints: [
      "Enlarged male breast tissue treated via liposuction with/without gland excision.",
    ],
    infoImage: "/surgery/gynecomastia/gynecomastiaLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/surgery/gynecomastia/gynecomastiaLogo.png",
    normalLabel: "NORMAL",
    conditionLabel: "GYNECOMASTIA",
    details: {
      diseaseName: "Gynecomastia",
      surgeryName: "Liposuction + Gland Excision",
      duration: "45 to 90 Minutes",
      treatedBy: "Plastic Surgeon",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Hidden Scar", img: "/icons/award.png" },
      { color: "bg-green-500", text: "Day-care", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Post-op Care", img: "/icons/heart.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Contoured Chest", "Low Downtime", "Expert Care"],
  },
  {
    key: "ovarian_cyst",
    slug: "ovarian-cyst",
    title: "Ovarian Cyst Surgery in {city} – Laparoscopic Cystectomy",
    description: "Minimally invasive removal of symptomatic ovarian cysts in {city} with fast recovery.",
    phone: "+91 9876543210",
    conditionTitle: "Ovarian Cyst",
    descriptionPoints: [
      "Laparoscopic cystectomy preserves ovarian tissue when feasible.",
    ],
    infoImage: "/surgery/ovarianCyst/ovarianCystLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/surgery/ovarianCyst/ovarianCystLogo.png",
    normalLabel: "NORMAL",
    conditionLabel: "OVARIAN CYST",
    details: {
      diseaseName: "Ovarian Cyst",
      surgeryName: "Laparoscopic Cystectomy",
      duration: "30 to 60 Minutes",
      treatedBy: "Gynecologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "Minimally Invasive", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Fertility Friendly", img: "/icons/award.png" },
      { color: "bg-blue-600", text: "Quick Recovery", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Small Scars", "Fast Healing", "Cashless Available"],
  },
  {
    key: "kidney_stones",
    slug: "kidney-stones",
    title: "Kidney Stone Treatment in {city} – RIRS / URS / ESWL",
    description: "Advanced, minimally invasive kidney stone treatments in {city} by expert urologists.",
    phone: "+91 9876543210",
    conditionTitle: "Kidney Stones",
    descriptionPoints: [
      "Treatment options include RIRS, URS, ESWL or PCNL based on size and location.",
    ],
    infoImage: "/surgery/kidneyStones/kidneyStonesLogo.png",
    normalImage: "/cards/p1.png",
    conditionImage: "/surgery/kidneyStones/kidneyStonesLogo.png",
    normalLabel: "NORMAL",
    conditionLabel: "KIDNEY STONES",
    details: {
      diseaseName: "Renal / Ureteric Calculi",
      surgeryName: "RIRS / URS / ESWL / PCNL",
      duration: "30 to 90 Minutes",
      treatedBy: "Urologist",
    },
    benefits: [
      { color: "bg-yellow-400", text: "No Big Cuts", img: "/icons/list.png" },
      { color: "bg-green-500", text: "Same Day Discharge", img: "/icons/cal.png" },
      { color: "bg-blue-600", text: "Quick Relief", img: "/icons/clock.png" },
      { color: "bg-red-400", text: "Insurance Support", img: "/icons/insuranceclaim.png" },
      { color: "bg-pink-400", text: "24/7 Support", img: "/icons/phone.png" },
    ],
    benefitsList: ["Minimally Invasive", "Fast Recovery", "Insurance Covered"],
  },
];
