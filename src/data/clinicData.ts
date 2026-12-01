export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  officialUrl: string;
  iconName:
    | 'Brain'
    | 'Sparkles'
    | 'ShieldAlert'
    | 'UserCheck'
    | 'Home'
    | 'HeartHandshake'
    | 'Pill'
    | 'Users';
  badge?: string;
}

export const CLINIC_INFO = {
  name: 'Impact Counseling Clinic',
  legalName: 'Impact Counseling Clinic, Inc.',
  phoneDisplay: '(870) 356-7404',
  phoneHref: 'tel:+18703567404',
  email: 'admission@impactcounselingclinic.com',
  emailHref: 'mailto:admission@impactcounselingclinic.com',
  mainOffice: {
    label: 'Main Office — Glenwood, AR',
    street: '408 N 1st St. Suite C',
    cityStateZip: 'Glenwood, AR 71943',
    fullAddress: '408 N 1st St. Suite C, Glenwood, AR 71943',
    note: 'Primary Clinic Location',
    mapsUrl: 'https://maps.app.goo.gl/7vhFQBdkDDEQ81Rr7',
  },
  secondaryOffice: {
    label: 'Secondary Office — Dierks, AR',
    street: '1124 Main Ave.',
    cityStateZip: 'Dierks, AR 71833',
    fullAddress: '1124 Main Ave., Dierks, AR 71833',
    note: 'By Appointment Only',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=1124+Main+Ave,+Dierks,+AR+71833',
  },
  officialSiteUrl: 'https://impactcounselingclinicinc.com/',
  privacyPolicyUrl: 'https://impactcounselingclinicinc.com/privacy-policy',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61558678386476',
  crisisResources: {
    lifelinePhone: '988',
    lifelineUrl: 'https://988lifeline.org/',
    arkansasCrisisUrl: 'https://www.arcrisis.org/',
  },
  mission:
    'Impact Counseling Clinic, Inc., will be known in our community as a caring and supportive facility. As highly trained healthcare professionals in a provider-led clinic, we are driven by our core beliefs: ethics, values, respect, and kindness.',
  vision:
    'Impact Counseling Clinic, Inc., provides comfort for those who battle mental illness. We stand with our clients to let them know they are not alone, assisting them with self-development in restoring wellness, peace, and harmony in their life.',
  quote: {
    text: "Therapy is not about 'fixing' you; it's about helping you access the strength and resilience already within you.",
    author: 'Brené Brown',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'individual-therapy',
    title: 'Individual Therapy',
    shortDescription:
      'A collaborative, one-on-one space tailored to your unique experiences, life transitions, and personal growth goals.',
    fullDescription:
      'Our individual therapy is not a one-size-fits-all approach; it is a collaborative and tailored journey designed to meet you where you are. Whether you are navigating life transitions, seeking coping strategies, or exploring personal growth, our therapists provide a safe, supportive space grounded in empathy and understanding.',
    highlights: [
      'Tailored support aligned with your personal goals',
      'Coping strategies for stress, transitions, and daily challenges',
      'A safe, respectful space for self-discovery and emotional wellness',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/individual-therapy/',
    iconName: 'UserCheck',
  },
  {
    id: 'family-centered-treatment',
    title: 'Family Centered Treatment',
    shortDescription:
      'An evidence-based, trauma-informed home-based model focused on family preservation, attachment, and resiliency.',
    fullDescription:
      'Family Centered Treatment (FCT) is an evidence-based trauma treatment model of home-based family therapy—including Intensive In-Home Services—focusing on holistic, family-derived goals related to family functioning, preservation, permanency, and reunification. By partnering with youth, siblings, caregivers, and other key family members, FCT helps strengthen attachment and build lasting resiliency.',
    highlights: [
      'Home-based family therapy & Intensive In-Home Services',
      'Rooted in Eco-Structural and Emotionally Focused approaches',
      'Serving Montgomery, Garland, Hot Spring, Pike, Clark, Hempstead, Little River, Miller, Sevier, and Howard counties',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/family-centered-treatent/',
    iconName: 'Home',
    badge: 'Intensive In-Home',
  },
  {
    id: 'marriage-and-family-therapy',
    title: 'Marriage & Family Therapy',
    shortDescription:
      'Guided sessions to strengthen relationships, improve communication, and navigate family dynamics together.',
    fullDescription:
      'Our Marriage & Family Therapy services are designed to strengthen and restore relationships within your family and marriage. Our therapists focus on enhancing communication, resolving conflicts, and fostering deeper understanding so every family member feels heard and valued.',
    highlights: [
      'Improved communication and constructive conflict resolution',
      'Healthy boundaries and stronger family bonds',
      'Supportive environment tailored to your family dynamics',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/marriage-and-family-therapy/',
    iconName: 'HeartHandshake',
  },
  {
    id: 'child-and-youth-services',
    title: 'Child & Youth Services',
    shortDescription:
      'Age-appropriate support nurturing young minds with coping skills, emotional regulation, and resilience.',
    fullDescription:
      'Every child and adolescent is unique. Our Child & Youth Services provide age-appropriate, supportive care from early childhood through adolescence—working closely with families to help young people manage stress and anxiety, build emotional regulation, and thrive at home, school, and in the community.',
    highlights: [
      'Personalized plans tailored to each developmental stage',
      'Emotional regulation and healthy coping skills',
      'Collaborative family involvement for long-term support',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/child-and-youth-services/',
    iconName: 'Sparkles',
  },
  {
    id: 'behavioral-services',
    title: 'Behavioral Services',
    shortDescription:
      'Individualized interventions addressing behavioral health challenges and building practical strategies for positive change.',
    fullDescription:
      'We focus on individualized behavioral services tailored to each client’s needs—emphasizing understanding the root causes of behavioral challenges, setting achievable goals, and developing practical, supportive strategies for meaningful improvement.',
    highlights: [
      'Thorough needs assessment and individualized planning',
      'Practical tools and strategies for daily behavior management',
      'Ongoing progress check-ins and supportive guidance',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/behavioral-services/',
    iconName: 'Brain',
  },
  {
    id: 'medication-management',
    title: 'Medication Management',
    shortDescription:
      'Careful monitoring, education, and ongoing follow-up to support a safe, effective treatment plan.',
    fullDescription:
      'Our Medication Management services provide comprehensive support to help ensure your medication regimen is safe, well-understood, and tailored to your individual needs. We work closely with clients to answer questions, monitor progress, and make thoughtful adjustments over time.',
    highlights: [
      'Individualized medication assessment and close monitoring',
      'Clear education so you feel informed about your care',
      'Consistent follow-ups to support stability and well-being',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/medication-management/',
    iconName: 'Pill',
  },
  {
    id: 'group-therapy',
    title: 'Group Therapy',
    shortDescription:
      'Therapist-guided group sessions fostering shared understanding, connection, and practical coping skills.',
    fullDescription:
      'Group therapy offers a supportive, structured environment where individuals can connect with peers facing similar challenges, share perspectives, and practice healthy communication skills under the guidance of an experienced therapist.',
    highlights: [
      'Build a supportive network and reduce feelings of isolation',
      'Learn coping strategies from both peers and professionals',
      'Enhance communication and interpersonal skills',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/group-therapy/',
    iconName: 'Users',
  },
  {
    id: 'crisis-services',
    title: 'Crisis Services',
    shortDescription:
      'Compassionate short-term stabilization, safety planning, and follow-up support during difficult moments.',
    fullDescription:
      'Our Crisis Services focus on short-term stabilization, personalized safety planning, and connecting clients with supportive community resources during personal crises or family emergencies. For life-threatening emergencies or immediate danger, always call 911 or the 988 Suicide & Crisis Lifeline.',
    highlights: [
      'Short-term stabilization and compassionate support',
      'Personalized safety planning and resource connection',
      'Follow-up care to support ongoing resilience',
    ],
    officialUrl: 'https://impactcounselingclinicinc.com/crisis-services/',
    iconName: 'ShieldAlert',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Compassionate Support',
    description:
      'A provider-led clinic guided by ethics, values, respect, and kindness—where you are met with warmth and understanding.',
  },
  {
    title: 'Individualized Care',
    description:
      'Therapy is never one-size-fits-all. Your care plan is shaped around your unique experiences, strengths, and goals.',
  },
  {
    title: 'Individuals & Families',
    description:
      'Comprehensive services spanning individual therapy, child and youth support, couples, families, and Intensive In-Home care.',
  },
  {
    title: 'A Welcoming Environment',
    description:
      'A calm, respectful space in Glenwood and Dierks designed to help you feel comfortable, safe, and heard.',
  },
  {
    title: 'Commitment to Personal Growth',
    description:
      'Partnering with you to build practical coping tools, resilience, and lasting positive change at your own pace.',
  },
];
