export interface BmiResult {
  bmi: number;
  category: 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obese';
  healthyRangeKg: [number, number];
}

export function calculateBmi(heightCm: number, weightKg: number): BmiResult {
  const heightM = Math.max(heightCm, 100) / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  let category: BmiResult['category'] = 'Normal Weight';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal Weight';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  const minHealthy = Math.round(18.5 * heightM * heightM);
  const maxHealthy = Math.round(24.9 * heightM * heightM);

  return {
    bmi,
    category,
    healthyRangeKg: [minHealthy, maxHealthy],
  };
}

export type BiologicalSex = 'male' | 'female';
export type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'athlete';
export type FitnessGoal = 'fat_loss' | 'maintain' | 'muscle_gain';

export const ACTIVITY_MULTIPLIERS: Record<
  ActivityLevel,
  { label: string; factor: number }
> = {
  sedentary: { label: 'Desk job · little exercise', factor: 1.2 },
  light: { label: 'Light · 1–3 workouts/wk', factor: 1.375 },
  moderate: { label: 'Moderate · 3–5 workouts/wk', factor: 1.55 },
  active: { label: 'High · 6 days/wk training', factor: 1.725 },
  athlete: { label: 'Intense · 2x daily / physical work', factor: 1.9 },
};

export interface MacroResult {
  bmr: number;
  maintenanceCalories: number;
  targetCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
}

/**
 * Mifflin-St Jeor equation for BMR + goal-adjusted daily calories & macros.
 */
export function calculateMacros(params: {
  sex: BiologicalSex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: FitnessGoal;
}): MacroResult {
  const { sex, age, heightCm, weightKg, activity, goal } = params;

  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(sex === 'male' ? base + 5 : base - 161);
  const maintenanceCalories = Math.round(
    bmr * ACTIVITY_MULTIPLIERS[activity].factor
  );

  let targetCalories = maintenanceCalories;
  if (goal === 'fat_loss') targetCalories = Math.max(1200, maintenanceCalories - 450);
  if (goal === 'muscle_gain') targetCalories = maintenanceCalories + 300;

  // Protein: ~1.8g/kg for fat loss & muscle gain, ~1.6g/kg maintenance
  const proteinMultiplier = goal === 'maintain' ? 1.6 : 1.9;
  const proteinGrams = Math.round(weightKg * proteinMultiplier);

  // Fats: ~25% of target calories
  const fatCalories = targetCalories * 0.25;
  const fatsGrams = Math.round(fatCalories / 9);

  // Remaining calories allocated to carbs
  const remainingCalories = Math.max(
    200,
    targetCalories - proteinGrams * 4 - fatsGrams * 9
  );
  const carbsGrams = Math.round(remainingCalories / 4);

  return {
    bmr,
    maintenanceCalories,
    targetCalories,
    proteinGrams,
    carbsGrams,
    fatsGrams,
  };
}
