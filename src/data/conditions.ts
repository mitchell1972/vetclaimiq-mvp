export interface Condition {
  id: string;
  name: string;
  category: string;
  commonRatings: number[];
  description: string;
}

export interface SecondaryRelationship {
  primaryId: string;
  primaryName: string;
  secondaryId: string;
  secondaryName: string;
  confidence: 'High' | 'Medium' | 'Low';
  explanation: string;
}

export const conditions: Condition[] = [
  { id: 'ptsd', name: 'PTSD', category: 'Mental Health', commonRatings: [10, 30, 50, 70, 100], description: 'Post-Traumatic Stress Disorder' },
  { id: 'tinnitus', name: 'Tinnitus', category: 'Hearing', commonRatings: [10], description: 'Ringing in the ears' },
  { id: 'hearing-loss', name: 'Bilateral Hearing Loss', category: 'Hearing', commonRatings: [0, 10, 20, 30, 40, 50], description: 'Loss of hearing in both ears' },
  { id: 'back-pain', name: 'Lumbosacral Strain', category: 'Musculoskeletal', commonRatings: [10, 20, 40, 60], description: 'Lower back pain/strain' },
  { id: 'knee-left', name: 'Left Knee Condition', category: 'Musculoskeletal', commonRatings: [10, 20, 30], description: 'Left knee instability or limitation' },
  { id: 'knee-right', name: 'Right Knee Condition', category: 'Musculoskeletal', commonRatings: [10, 20, 30], description: 'Right knee instability or limitation' },
  { id: 'migraines', name: 'Migraine Headaches', category: 'Neurological', commonRatings: [0, 10, 30, 50], description: 'Chronic migraine headaches' },
  { id: 'sleep-apnea', name: 'Sleep Apnea', category: 'Respiratory', commonRatings: [0, 30, 50, 100], description: 'Obstructive sleep apnea' },
  { id: 'depression', name: 'Major Depressive Disorder', category: 'Mental Health', commonRatings: [10, 30, 50, 70, 100], description: 'Clinical depression' },
  { id: 'anxiety', name: 'Generalized Anxiety Disorder', category: 'Mental Health', commonRatings: [10, 30, 50, 70, 100], description: 'Chronic anxiety' },
  { id: 'radiculopathy', name: 'Radiculopathy', category: 'Neurological', commonRatings: [10, 20, 40, 60], description: 'Nerve root compression' },
  { id: 'gerd', name: 'GERD', category: 'Digestive', commonRatings: [10, 30, 60], description: 'Gastroesophageal reflux disease' },
  { id: 'shoulder-left', name: 'Left Shoulder Condition', category: 'Musculoskeletal', commonRatings: [10, 20, 30, 40], description: 'Left shoulder limitation' },
  { id: 'shoulder-right', name: 'Right Shoulder Condition', category: 'Musculoskeletal', commonRatings: [10, 20, 30, 40], description: 'Right shoulder limitation' },
  { id: 'ankle-left', name: 'Left Ankle Condition', category: 'Musculoskeletal', commonRatings: [10, 20], description: 'Left ankle instability' },
  { id: 'ankle-right', name: 'Right Ankle Condition', category: 'Musculoskeletal', commonRatings: [10, 20], description: 'Right ankle instability' },
  { id: 'eczema', name: 'Eczema / Dermatitis', category: 'Skin', commonRatings: [0, 10, 30, 60], description: 'Chronic skin condition' },
  { id: 'sinusitis', name: 'Chronic Sinusitis', category: 'Respiratory', commonRatings: [0, 10, 30, 50], description: 'Chronic sinus inflammation' },
  { id: 'flat-feet', name: 'Bilateral Flat Feet (Pes Planus)', category: 'Musculoskeletal', commonRatings: [0, 10, 30, 50], description: 'Fallen arches in both feet' },
  { id: 'scars', name: 'Scars (Painful/Unstable)', category: 'Skin', commonRatings: [10, 20, 30], description: 'Service-connected scarring' },
  { id: 'diabetes', name: 'Diabetes Mellitus Type II', category: 'Endocrine', commonRatings: [10, 20, 40, 60, 100], description: 'Type 2 diabetes' },
  { id: 'hip-condition', name: 'Hip Condition', category: 'Musculoskeletal', commonRatings: [10, 20, 30, 40], description: 'Hip limitation of motion' },
  { id: 'ibs', name: 'Irritable Bowel Syndrome', category: 'Digestive', commonRatings: [0, 10, 30], description: 'Chronic bowel condition' },
  { id: 'peripheral-neuropathy', name: 'Peripheral Neuropathy', category: 'Neurological', commonRatings: [10, 20, 40, 60], description: 'Nerve damage in extremities' },
];

export const secondaryRelationships: SecondaryRelationship[] = [
  { primaryId: 'ptsd', primaryName: 'PTSD', secondaryId: 'migraines', secondaryName: 'Migraine Headaches', confidence: 'High', explanation: 'PTSD commonly causes chronic tension and migraine headaches due to heightened stress response and hyperarousal.' },
  { primaryId: 'ptsd', primaryName: 'PTSD', secondaryId: 'sleep-apnea', secondaryName: 'Sleep Apnea', confidence: 'High', explanation: 'PTSD disrupts sleep architecture and can cause or aggravate obstructive sleep apnea through weight gain and medication side effects.' },
  { primaryId: 'ptsd', primaryName: 'PTSD', secondaryId: 'gerd', secondaryName: 'GERD', confidence: 'Medium', explanation: 'Chronic stress from PTSD increases stomach acid production and can lead to gastroesophageal reflux disease.' },
  { primaryId: 'ptsd', primaryName: 'PTSD', secondaryId: 'depression', secondaryName: 'Major Depressive Disorder', confidence: 'High', explanation: 'PTSD and depression frequently co-occur. The chronic trauma response can lead to clinical depression.' },
  { primaryId: 'ptsd', primaryName: 'PTSD', secondaryId: 'ibs', secondaryName: 'Irritable Bowel Syndrome', confidence: 'Medium', explanation: 'The gut-brain connection means PTSD-related stress commonly manifests as IBS symptoms.' },
  { primaryId: 'back-pain', primaryName: 'Lumbosacral Strain', secondaryId: 'radiculopathy', secondaryName: 'Radiculopathy', confidence: 'High', explanation: 'Chronic back conditions frequently lead to nerve root compression causing radiculopathy in the lower extremities.' },
  { primaryId: 'back-pain', primaryName: 'Lumbosacral Strain', secondaryId: 'hip-condition', secondaryName: 'Hip Condition', confidence: 'Medium', explanation: 'Altered gait from back pain causes compensatory stress on hip joints.' },
  { primaryId: 'back-pain', primaryName: 'Lumbosacral Strain', secondaryId: 'knee-left', secondaryName: 'Left Knee Condition', confidence: 'Medium', explanation: 'Altered gait and posture from chronic back pain puts additional stress on knee joints.' },
  { primaryId: 'knee-left', primaryName: 'Left Knee Condition', secondaryId: 'knee-right', secondaryName: 'Right Knee Condition', confidence: 'High', explanation: 'Favoring an injured knee shifts weight-bearing to the opposite knee, causing bilateral knee problems.' },
  { primaryId: 'knee-left', primaryName: 'Left Knee Condition', secondaryId: 'hip-condition', secondaryName: 'Hip Condition', confidence: 'Medium', explanation: 'Knee conditions alter gait mechanics, causing compensatory hip problems.' },
  { primaryId: 'sleep-apnea', primaryName: 'Sleep Apnea', secondaryId: 'depression', secondaryName: 'Major Depressive Disorder', confidence: 'High', explanation: 'Chronic sleep disruption from sleep apnea is strongly linked to development of depression.' },
  { primaryId: 'sleep-apnea', primaryName: 'Sleep Apnea', secondaryId: 'migraines', secondaryName: 'Migraine Headaches', confidence: 'Medium', explanation: 'Oxygen desaturation during sleep apnea episodes can trigger chronic headaches and migraines.' },
  { primaryId: 'diabetes', primaryName: 'Diabetes Mellitus Type II', secondaryId: 'peripheral-neuropathy', secondaryName: 'Peripheral Neuropathy', confidence: 'High', explanation: 'Diabetes is the leading cause of peripheral neuropathy due to nerve damage from elevated blood sugar.' },
  { primaryId: 'diabetes', primaryName: 'Diabetes Mellitus Type II', secondaryId: 'eczema', secondaryName: 'Eczema / Dermatitis', confidence: 'Low', explanation: 'Diabetes can cause skin conditions including diabetic dermopathy and increased susceptibility to skin issues.' },
  { primaryId: 'flat-feet', primaryName: 'Bilateral Flat Feet', secondaryId: 'knee-left', secondaryName: 'Left Knee Condition', confidence: 'High', explanation: 'Flat feet alter biomechanics of the lower extremity chain, leading to knee pain and conditions.' },
  { primaryId: 'flat-feet', primaryName: 'Bilateral Flat Feet', secondaryId: 'back-pain', secondaryName: 'Lumbosacral Strain', confidence: 'Medium', explanation: 'Poor foot arch support disrupts spinal alignment, contributing to lower back pain.' },
  { primaryId: 'depression', primaryName: 'Major Depressive Disorder', secondaryId: 'sleep-apnea', secondaryName: 'Sleep Apnea', confidence: 'Medium', explanation: 'Depression-related weight gain and medication side effects can cause or worsen sleep apnea.' },
  { primaryId: 'tinnitus', primaryName: 'Tinnitus', secondaryId: 'depression', secondaryName: 'Major Depressive Disorder', confidence: 'Medium', explanation: 'Chronic tinnitus significantly impacts quality of life and can lead to depression and anxiety.' },
  { primaryId: 'tinnitus', primaryName: 'Tinnitus', secondaryId: 'migraines', secondaryName: 'Migraine Headaches', confidence: 'Medium', explanation: 'Tinnitus and migraines share neurological pathways and commonly co-occur.' },
];

export const compensationRates2024: Record<number, number> = {
  0: 0,
  10: 171.23,
  20: 338.49,
  30: 524.31,
  40: 755.28,
  50: 1075.16,
  60: 1361.88,
  70: 1716.28,
  80: 1995.01,
  90: 2241.91,
  100: 3737.85,
};

export function calculateCombinedRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sorted = [...ratings].sort((a, b) => b - a);
  let remaining = 100;
  for (const rating of sorted) {
    remaining = remaining - (remaining * rating) / 100;
  }
  const combined = 100 - remaining;
  return Math.round(combined / 10) * 10;
}

export function getCompensation(rating: number): number {
  const roundedRating = Math.round(rating / 10) * 10;
  return compensationRates2024[roundedRating] || 0;
}
