export interface WaiverData {
  // Step 1: Business
  businessName: string;
  businessAddress: string;
  businessCity: string;
  businessState: string;
  businessZip: string;
  activityType: string;
  activityDescription: string;

  // Step 2: Risks
  specificRisks: string[];
  customRisks: string;
  equipmentUsed: string;
  physicalRequirements: string;

  // Step 3: Clauses
  assumptionOfRisk: boolean;
  releaseOfLiability: boolean;
  indemnification: boolean;
  medicalAcknowledgment: boolean;
  photoVideoRelease: boolean;
  emergencyMedicalConsent: boolean;
  propertyDamage: boolean;
  disputeResolution: "arbitration" | "mediation" | "litigation";
  governingState: string;
  minorParticipants: boolean;

  // Step 4: Customization
  effectiveDate: string;
  expirationDate: string;
  additionalTerms: string;
}

const ACTIVITY_RISKS: Record<string, string[]> = {
  gym: [
    "muscle strains, sprains, and tears",
    "back, neck, and joint injuries from improper form",
    "injuries from dropped or malfunctioning equipment",
    "cardiovascular events including heart attack or stroke",
    "dehydration and heat-related illness",
    "slip and fall injuries on wet surfaces",
  ],
  yoga: [
    "muscle and ligament strains from overstretching",
    "wrist, shoulder, and neck injuries from inversions",
    "back injuries from improper alignment",
    "dizziness or fainting during practice",
    "aggravation of pre-existing injuries",
    "injuries from hot/heated room environments",
  ],
  adventure: [
    "falls from height resulting in serious injury or death",
    "rope burns, abrasions, and equipment-related injuries",
    "head injuries including concussion",
    "broken bones and dislocations",
    "exposure to inclement weather conditions",
    "injuries caused by other participants",
  ],
  trampoline: [
    "spinal cord injuries including paralysis",
    "broken bones, fractures, and dislocations",
    "head and neck injuries including concussion",
    "collisions with other jumpers or surfaces",
    "landing injuries on foam pits or airbags",
    "falls from elevated surfaces",
  ],
  water: [
    "drowning or near-drowning incidents",
    "hypothermia from cold water exposure",
    "slip and fall injuries on wet surfaces",
    "injuries from watercraft, equipment, or marine life",
    "ear, nose, and sinus infections",
    "sunburn and heat-related illness",
  ],
  events: [
    "slip, trip, and fall injuries",
    "crowd-related injuries including crushing",
    "exposure to loud noise causing hearing damage",
    "food-related allergic reactions",
    "injuries from temporary structures or equipment",
    "heat exposure and dehydration",
  ],
  martial_arts: [
    "bruises, contusions, and abrasions from sparring",
    "broken bones and joint dislocations",
    "concussion and head injuries",
    "internal injuries from strikes",
    "eye injuries and dental damage",
    "muscle strains and ligament tears",
  ],
  equine: [
    "falls from horses resulting in serious injury or death",
    "kicks, bites, and trampling by animals",
    "injuries from mounting, dismounting, or grooming",
    "allergic reactions to animals or hay",
    "equipment failure (saddle, stirrups, reins)",
    "unpredictable animal behavior causing loss of control",
  ],
  cycling: [
    "crashes resulting in road rash, fractures, or head injury",
    "collisions with vehicles, other cyclists, or obstacles",
    "mechanical failure of bicycle or equipment",
    "injuries from uneven terrain or trail conditions",
    "heat exhaustion and dehydration",
    "exposure to traffic and road hazards",
  ],
  ski: [
    "collisions with trees, other skiers, or structures",
    "falls resulting in broken bones, ACL tears, or head injury",
    "frostbite and hypothermia from cold exposure",
    "altitude sickness",
    "avalanche danger in backcountry areas",
    "equipment malfunction (bindings, lifts, helmets)",
  ],
  camp: [
    "injuries from outdoor terrain (uneven ground, rocks, roots)",
    "wildlife encounters (insects, snakes, bears)",
    "allergic reactions to plants, food, or environmental factors",
    "waterborne illness from lakes or streams",
    "campfire burns and smoke inhalation",
    "weather-related hazards (lightning, flash floods, extreme heat)",
  ],
  workshop: [
    "cuts, burns, or abrasions from tools and materials",
    "allergic reactions to paints, solvents, or materials",
    "eye injuries from projectiles or chemicals",
    "slip and fall injuries",
    "repetitive motion injuries",
    "injuries from shared equipment or workspace",
  ],
};

export function generateWaiver(data: WaiverData): string {
  const date = data.effectiveDate
    ? new Date(data.effectiveDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  const risks = [
    ...(ACTIVITY_RISKS[data.activityType] || ACTIVITY_RISKS.events),
    ...(data.customRisks
      ? data.customRisks
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean)
      : []),
    ...data.specificRisks.filter(Boolean),
  ];

  const state = data.governingState || data.businessState || "California";
  const fullAddress = [data.businessAddress, data.businessCity, data.businessState, data.businessZip]
    .filter(Boolean)
    .join(", ");

  let waiver = "";

  // ============ HEADER ============
  waiver += `RELEASE OF LIABILITY, WAIVER OF CLAIMS, ASSUMPTION OF RISK,\n`;
  waiver += `AND INDEMNITY AGREEMENT\n\n`;
  waiver += `("Waiver and Release")\n\n`;
  waiver += `Business/Organization: ${data.businessName}\n`;
  waiver += `Address: ${fullAddress}\n`;
  waiver += `Effective Date: ${date}\n`;
  if (data.expirationDate) {
    waiver += `Expiration Date: ${new Date(data.expirationDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}\n`;
  }
  waiver += `\n`;
  waiver += `${"─".repeat(72)}\n\n`;

  // ============ RECITALS ============
  waiver += `PLEASE READ THIS DOCUMENT CAREFULLY. BY SIGNING THIS DOCUMENT, YOU ARE WAIVING CERTAIN LEGAL RIGHTS, INCLUDING THE RIGHT TO SUE OR CLAIM COMPENSATION FOLLOWING AN ACCIDENT.\n\n`;

  waiver += `This Release of Liability, Waiver of Claims, Assumption of Risk, and Indemnity Agreement ("Agreement") is entered into between ${data.businessName} ("Organization"), its owners, directors, officers, employees, agents, contractors, volunteers, representatives, and assigns (collectively, "Released Parties"), and the undersigned participant ("Participant").\n\n`;

  // ============ DESCRIPTION OF ACTIVITIES ============
  waiver += `1. DESCRIPTION OF ACTIVITIES\n\n`;
  waiver += `The Participant wishes to voluntarily participate in the following activities provided by or associated with the Organization:\n\n`;
  waiver += `Activity Type: ${getActivityLabel(data.activityType)}\n\n`;
  if (data.activityDescription) {
    waiver += `Description: ${data.activityDescription}\n\n`;
  }
  if (data.equipmentUsed) {
    waiver += `Equipment and/or facilities involved: ${data.equipmentUsed}\n\n`;
  }
  if (data.physicalRequirements) {
    waiver += `Physical requirements and fitness level: ${data.physicalRequirements}\n\n`;
  }

  // ============ ACKNOWLEDGMENT OF RISKS ============
  waiver += `2. ACKNOWLEDGMENT AND ASSUMPTION OF RISKS\n\n`;
  waiver += `The Participant acknowledges that participation in the above-described activities involves inherent risks that cannot be eliminated regardless of the care taken by the Organization. These inherent risks include, but are not limited to:\n\n`;

  risks.forEach((risk, i) => {
    waiver += `   ${String.fromCharCode(97 + (i % 26))}) ${risk};\n`;
  });
  waiver += `\n`;

  waiver += `The Participant further acknowledges that the above list is not exhaustive and that other risks, both known and unknown, may exist. The Participant acknowledges that such risks may result in serious bodily injury, permanent disability, paralysis, or death, as well as property damage or loss.\n\n`;

  if (data.assumptionOfRisk) {
    waiver += `VOLUNTARY ASSUMPTION OF RISK: The Participant hereby voluntarily assumes all risks of injury, illness, damage, or loss that may result from participation in the activities described herein, whether caused by the negligence of the Released Parties or otherwise. The Participant acknowledges that they are voluntarily participating with full knowledge of the dangers involved and hereby agree to accept and assume all such risks.\n\n`;
  }

  // ============ RELEASE OF LIABILITY ============
  if (data.releaseOfLiability) {
    waiver += `3. RELEASE OF LIABILITY AND WAIVER OF CLAIMS\n\n`;
    waiver += `In consideration of being permitted to participate in the activities described herein, the Participant, on behalf of themselves and their heirs, executors, administrators, personal representatives, next of kin, successors, and assigns, hereby:\n\n`;
    waiver += `   a) RELEASES, WAIVES, DISCHARGES, AND COVENANTS NOT TO SUE the Released Parties from any and all liability, claims, demands, actions, causes of action, suits, costs, expenses (including attorney's fees), and damages of every kind and nature arising out of or relating to any loss, damage, or injury (including death) that may be sustained by the Participant, whether caused by the negligence of the Released Parties or otherwise, while participating in the activities or while in, on, or around the premises;\n\n`;
    waiver += `   b) AGREES that this Release and Waiver extends to all claims of every kind and nature, whether known or unknown, foreseen or unforeseen, future or contingent;\n\n`;
    waiver += `   c) AGREES that this Release is intended to be as broad and inclusive as permitted by the laws of the State of ${state}, and that if any portion is held invalid, the remainder shall continue in full legal force and effect.\n\n`;
  }

  // ============ INDEMNIFICATION ============
  if (data.indemnification) {
    waiver += `4. INDEMNIFICATION AND HOLD HARMLESS\n\n`;
    waiver += `The Participant agrees to INDEMNIFY, DEFEND, AND HOLD HARMLESS the Released Parties from and against any and all claims, actions, suits, procedures, costs, expenses (including reasonable attorney's fees), damages, and liabilities, including but not limited to any claims made by a co-participant or third party, arising out of or in any way connected with the Participant's participation in the activities described herein.\n\n`;
    waiver += `This indemnification obligation shall include, without limitation, claims arising from:\n`;
    waiver += `   a) The Participant's own negligence or fault;\n`;
    waiver += `   b) The Participant's violation of any law, regulation, or rule;\n`;
    waiver += `   c) The Participant's failure to follow safety instructions or guidelines;\n`;
    waiver += `   d) Any rescue attempts made necessary by the Participant's actions.\n\n`;
  }

  // ============ MEDICAL ACKNOWLEDGMENT ============
  if (data.medicalAcknowledgment) {
    waiver += `5. MEDICAL ACKNOWLEDGMENT AND AUTHORIZATION\n\n`;
    waiver += `The Participant represents and warrants that:\n\n`;
    waiver += `   a) They are physically and mentally fit to participate in the activities;\n`;
    waiver += `   b) They have no medical condition, disability, or allergy that would prevent safe participation or that has not been disclosed to the Organization in writing;\n`;
    waiver += `   c) They are not under the influence of alcohol, drugs, or any substance that may impair their judgment or physical ability;\n`;
    waiver += `   d) They will immediately notify the Organization of any change in their physical condition during the activity.\n\n`;
    waiver += `The Participant acknowledges that the Organization does not provide medical insurance coverage for participants and that the Participant is solely responsible for their own health and accident insurance.\n\n`;
  }

  // ============ EMERGENCY MEDICAL CONSENT ============
  if (data.emergencyMedicalConsent) {
    waiver += `6. EMERGENCY MEDICAL CONSENT\n\n`;
    waiver += `In the event of an emergency, the Participant hereby authorizes the Organization and its representatives to secure emergency medical treatment, including transportation to a medical facility, on behalf of the Participant. The Participant agrees to bear all costs associated with such emergency medical treatment and transportation.\n\n`;
    waiver += `The Participant understands that this authorization is given in advance of any specific diagnosis, treatment, or hospital care being required, and is given to provide authority to render care which the attending medical personnel, in their best judgment, may deem advisable.\n\n`;
  }

  // ============ PHOTO/VIDEO RELEASE ============
  if (data.photoVideoRelease) {
    waiver += `7. PHOTO, VIDEO, AND MEDIA RELEASE\n\n`;
    waiver += `The Participant grants the Organization permission to photograph, film, or otherwise record the Participant's image, likeness, voice, and/or performance during the activities. The Participant grants the Organization the right to use such recordings for promotional, educational, advertising, or any other lawful purpose, in any and all media now known or hereafter devised, throughout the world, in perpetuity, without further compensation or notification to the Participant.\n\n`;
    waiver += `The Participant waives any right to inspect or approve the finished product or the advertising copy or other matter that may be used in connection therewith, or the use to which it may be applied.\n\n`;
  }

  // ============ PROPERTY DAMAGE ============
  if (data.propertyDamage) {
    waiver += `8. PROPERTY DAMAGE AND LOSS\n\n`;
    waiver += `The Participant acknowledges that the Organization is not responsible for any personal property that is lost, stolen, or damaged during the activities. The Participant agrees not to bring valuable personal property to the activity location unless necessary for participation.\n\n`;
    waiver += `In the event that the Participant causes damage to the Organization's property or facilities, the Participant agrees to be held financially responsible for the cost of repair or replacement.\n\n`;
  }

  // ============ RULES AND REGULATIONS ============
  waiver += `9. RULES, REGULATIONS, AND SAFETY\n\n`;
  waiver += `The Participant agrees to:\n\n`;
  waiver += `   a) Comply with all rules, regulations, guidelines, and instructions provided by the Organization and its staff;\n`;
  waiver += `   b) Use all safety equipment as required and directed;\n`;
  waiver += `   c) Immediately report any unsafe condition, equipment malfunction, or injury to Organization staff;\n`;
  waiver += `   d) Refrain from participation if conditions appear unsafe or beyond the Participant's ability level;\n`;
  waiver += `   e) Accept that the Organization reserves the right to refuse or terminate any Participant's involvement at any time for any reason, including but not limited to concerns regarding the safety of the Participant or others.\n\n`;

  // ============ DISPUTE RESOLUTION ============
  waiver += `10. DISPUTE RESOLUTION\n\n`;
  if (data.disputeResolution === "arbitration") {
    waiver += `Any dispute, claim, or controversy arising out of or relating to this Agreement or the breach thereof shall be settled by binding arbitration administered by the American Arbitration Association (AAA) or JAMS in accordance with its applicable rules. The arbitration shall take place in ${state}. The decision of the arbitrator shall be final and binding on both parties. Judgment on the award rendered by the arbitrator may be entered in any court having jurisdiction thereof.\n\n`;
    waiver += `THE PARTICIPANT WAIVES THE RIGHT TO A JURY TRIAL AND THE RIGHT TO PARTICIPATE IN A CLASS ACTION LAWSUIT OR CLASS-WIDE ARBITRATION.\n\n`;
  } else if (data.disputeResolution === "mediation") {
    waiver += `In the event of any dispute arising out of or relating to this Agreement, the parties agree to first attempt resolution through good-faith mediation before a mutually agreed-upon mediator in ${state}. If mediation fails to resolve the dispute within sixty (60) days, either party may pursue other legal remedies as permitted by law.\n\n`;
  } else {
    waiver += `Any dispute arising out of or relating to this Agreement shall be governed by the laws of the State of ${state} and shall be resolved in the courts of competent jurisdiction within ${state}.\n\n`;
  }

  // ============ GOVERNING LAW ============
  waiver += `11. GOVERNING LAW\n\n`;
  waiver += `This Agreement shall be governed by and construed in accordance with the laws of the State of ${state}, without regard to its conflict of law provisions.\n\n`;

  // ============ SEVERABILITY ============
  waiver += `12. SEVERABILITY\n\n`;
  waiver += `If any provision of this Agreement is held to be invalid, illegal, or unenforceable, the remaining provisions shall continue in full force and effect. The invalid or unenforceable provision shall be modified to the minimum extent necessary to make it valid, legal, and enforceable while preserving the intent of the parties.\n\n`;

  // ============ ENTIRE AGREEMENT ============
  waiver += `13. ENTIRE AGREEMENT\n\n`;
  waiver += `This Agreement constitutes the entire agreement between the parties concerning the subject matter herein and supersedes all prior and contemporaneous agreements, understandings, negotiations, and discussions, whether oral or written, between the parties.\n\n`;

  // ============ DURATION ============
  waiver += `14. DURATION AND SCOPE\n\n`;
  if (data.expirationDate) {
    waiver += `This Agreement shall remain in effect from ${date} through ${new Date(data.expirationDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} and shall apply to all activities participated in during this period.\n\n`;
  } else {
    waiver += `This Agreement shall remain in effect for a period of one (1) year from the date of execution and shall apply to all activities participated in during this period. The Participant may be required to execute a new agreement upon expiration.\n\n`;
  }

  // ============ MINOR PARTICIPANTS ============
  if (data.minorParticipants) {
    waiver += `15. MINOR PARTICIPANTS — PARENTAL/GUARDIAN CONSENT\n\n`;
    waiver += `If the Participant is under the age of eighteen (18) years, the undersigned parent or legal guardian ("Guardian") acknowledges that they have read this entire Agreement, understand its terms, and voluntarily sign it on behalf of the minor Participant.\n\n`;
    waiver += `The Guardian hereby agrees to all of the above terms on behalf of the minor and further agrees to INDEMNIFY, DEFEND, AND HOLD HARMLESS the Released Parties from any claims brought by or on behalf of the minor Participant, including any claims by the minor upon reaching the age of majority.\n\n`;
    waiver += `The Guardian represents that they have legal authority to consent to the minor's participation and to execute this Agreement on the minor's behalf.\n\n`;
  }

  // ============ ADDITIONAL TERMS ============
  if (data.additionalTerms) {
    waiver += `${data.minorParticipants ? "16" : "15"}. ADDITIONAL TERMS AND CONDITIONS\n\n`;
    waiver += `${data.additionalTerms}\n\n`;
  }

  // ============ ACKNOWLEDGMENT ============
  waiver += `${"─".repeat(72)}\n\n`;
  waiver += `ACKNOWLEDGMENT AND AGREEMENT\n\n`;
  waiver += `I HAVE READ THIS RELEASE OF LIABILITY, WAIVER OF CLAIMS, ASSUMPTION OF RISK, AND INDEMNITY AGREEMENT. I FULLY UNDERSTAND ITS TERMS. I UNDERSTAND THAT I AM GIVING UP SUBSTANTIAL RIGHTS, INCLUDING MY RIGHT TO SUE. I ACKNOWLEDGE THAT I AM SIGNING THIS AGREEMENT FREELY AND VOLUNTARILY, AND I INTEND MY SIGNATURE TO BE A COMPLETE AND UNCONDITIONAL RELEASE OF ALL LIABILITY TO THE GREATEST EXTENT ALLOWED BY LAW.\n\n\n`;

  // Signature blocks
  waiver += `PARTICIPANT:\n\n`;
  waiver += `Printed Name: _____________________________________________\n\n`;
  waiver += `Signature:    _____________________________________________\n\n`;
  waiver += `Date:         _____________________________________________\n\n`;
  waiver += `Email:        _____________________________________________\n\n`;
  waiver += `Phone:        _____________________________________________\n\n`;
  waiver += `Emergency Contact Name:  ___________________________________\n\n`;
  waiver += `Emergency Contact Phone: ___________________________________\n\n`;

  if (data.minorParticipants) {
    waiver += `\n`;
    waiver += `PARENT/LEGAL GUARDIAN (if Participant is under 18):\n\n`;
    waiver += `Printed Name: _____________________________________________\n\n`;
    waiver += `Signature:    _____________________________________________\n\n`;
    waiver += `Date:         _____________________________________________\n\n`;
    waiver += `Relationship to Minor: ____________________________________\n\n`;
  }

  waiver += `\n`;
  waiver += `${"─".repeat(72)}\n`;
  waiver += `Generated by WaiverFast (waiverfast.com) on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}\n`;
  waiver += `This document is a template and should be reviewed by a licensed attorney.\n`;

  return waiver;
}

function getActivityLabel(type: string): string {
  const labels: Record<string, string> = {
    gym: "Gym / Fitness Center Activities",
    yoga: "Yoga / Pilates Studio Activities",
    adventure: "Rock Climbing / Adventure Activities",
    trampoline: "Trampoline Park Activities",
    water: "Swimming / Water Sports Activities",
    events: "Events / Festival Activities",
    martial_arts: "Martial Arts / Boxing Activities",
    equine: "Horseback Riding / Equine Activities",
    cycling: "Cycling / Outdoor Sports Activities",
    ski: "Ski / Snowboard Resort Activities",
    camp: "Camp / Retreat Activities",
    workshop: "Classes / Workshop Activities",
  };
  return labels[type] || "Recreational Activities";
}

export function countClauses(data: WaiverData): number {
  let count = 4; // base: description, acknowledgment, rules, governing law, severability, entire agreement, duration
  if (data.assumptionOfRisk) count++;
  if (data.releaseOfLiability) count++;
  if (data.indemnification) count++;
  if (data.medicalAcknowledgment) count++;
  if (data.emergencyMedicalConsent) count++;
  if (data.photoVideoRelease) count++;
  if (data.propertyDamage) count++;
  if (data.minorParticipants) count++;
  count++; // dispute resolution
  count += 3; // severability, entire agreement, duration
  return count;
}

export function estimateWordCount(data: WaiverData): number {
  // Rough estimate
  let words = 800; // base
  if (data.assumptionOfRisk) words += 120;
  if (data.releaseOfLiability) words += 200;
  if (data.indemnification) words += 150;
  if (data.medicalAcknowledgment) words += 160;
  if (data.emergencyMedicalConsent) words += 100;
  if (data.photoVideoRelease) words += 120;
  if (data.propertyDamage) words += 100;
  if (data.minorParticipants) words += 150;
  words += (ACTIVITY_RISKS[data.activityType]?.length || 6) * 15;
  return words;
}
