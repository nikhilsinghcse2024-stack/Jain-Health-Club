import React, { useMemo, useState } from 'react';
import { Calculator, Flame, Scale } from 'lucide-react';
import {
  ACTIVITY_MULTIPLIERS,
  calculateBmi,
  calculateMacros,
  type ActivityLevel,
  type BiologicalSex,
  type FitnessGoal,
} from '../utils/calculators';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

interface CalculatorsSectionProps {
  onRequestPlan: (planLabel: string) => void;
}

export function CalculatorsSection({ onRequestPlan }: CalculatorsSectionProps) {
  // BMI State
  const [bmiHeight, setBmiHeight] = useState(172);
  const [bmiWeight, setBmiWeight] = useState(74);

  // Macro State
  const [sex, setSex] = useState<BiologicalSex>('male');
  const [age, setAge] = useState(27);
  const [macroHeight, setMacroHeight] = useState(172);
  const [macroWeight, setMacroWeight] = useState(74);
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<FitnessGoal>('fat_loss');

  const bmiResult = useMemo(
    () => calculateBmi(bmiHeight, bmiWeight),
    [bmiHeight, bmiWeight]
  );

  const macroResult = useMemo(
    () =>
      calculateMacros({
        sex,
        age,
        heightCm: macroHeight,
        weightKg: macroWeight,
        activity,
        goal,
      }),
    [sex, age, macroHeight, macroWeight, activity, goal]
  );

  const inputClass =
    'w-full rounded-lg bg-[#0A0F1E] border border-[#1F2A44] px-3.5 py-2.5 text-sm text-[#F7F3EE] tabular-nums focus:border-[#D4A373] focus:outline-none';

  return (
    <Section
      id="tools"
      kicker="Interactive Tools"
      title="BENCHMARK YOUR NUMBERS"
      subtitle="Use our quick BMI and Mifflin-St Jeor calorie estimators to establish a realistic starting target before stepping on the floor."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* BMI Calculator */}
        <Card className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[#D4A373]">
              <Scale className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Body Mass Index
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold uppercase text-[#F7F3EE]">
              BMI Calculator
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="bmi-height"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Height (cm)
                </label>
                <input
                  id="bmi-height"
                  type="number"
                  min={120}
                  max={220}
                  value={bmiHeight}
                  onChange={(e) =>
                    setBmiHeight(Math.max(120, Math.min(220, Number(e.target.value) || 120)))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="bmi-weight"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Weight (kg)
                </label>
                <input
                  id="bmi-weight"
                  type="number"
                  min={35}
                  max={180}
                  value={bmiWeight}
                  onChange={(e) =>
                    setBmiWeight(Math.max(35, Math.min(180, Number(e.target.value) || 35)))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#0A0F1E]/90 border border-[#1F2A44] p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-[#9CA3B5]">Estimated BMI</span>
                <span className="text-xs font-semibold text-[#5EEAD4]">
                  {bmiResult.category}
                </span>
              </div>
              <p className="mt-1 font-display text-4xl font-bold text-[#F7F3EE] tabular-nums">
                {bmiResult.bmi}
              </p>
              <p className="mt-2 text-xs text-[#9CA3B5] tabular-nums">
                Standard reference range for {bmiHeight} cm:{' '}
                <span className="text-[#F0D3B5]">
                  {bmiResult.healthyRangeKg[0]} – {bmiResult.healthyRangeKg[1]} kg
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#1F2A44]">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => onRequestPlan('Performance Plus')}
            >
              Get a personalised plan
            </Button>
          </div>
        </Card>

        {/* Calorie & Macro Calculator */}
        <Card className="lg:col-span-7 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[#D4A373]">
              <Flame className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Mifflin-St Jeor Equation
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold uppercase text-[#F7F3EE]">
              Daily Calorie & Macro Estimator
            </h3>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label
                  htmlFor="macro-sex"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Sex
                </label>
                <select
                  id="macro-sex"
                  value={sex}
                  onChange={(e) => setSex(e.target.value as BiologicalSex)}
                  className={inputClass}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="macro-age"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Age (yrs)
                </label>
                <input
                  id="macro-age"
                  type="number"
                  min={16}
                  max={80}
                  value={age}
                  onChange={(e) =>
                    setAge(Math.max(16, Math.min(80, Number(e.target.value) || 18)))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="macro-height"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Height (cm)
                </label>
                <input
                  id="macro-height"
                  type="number"
                  min={120}
                  max={220}
                  value={macroHeight}
                  onChange={(e) =>
                    setMacroHeight(Math.max(120, Math.min(220, Number(e.target.value) || 120)))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="macro-weight"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Weight (kg)
                </label>
                <input
                  id="macro-weight"
                  type="number"
                  min={35}
                  max={180}
                  value={macroWeight}
                  onChange={(e) =>
                    setMacroWeight(Math.max(35, Math.min(180, Number(e.target.value) || 35)))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="macro-activity"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Weekly Activity
                </label>
                <select
                  id="macro-activity"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as ActivityLevel)}
                  className={inputClass}
                >
                  {Object.entries(ACTIVITY_MULTIPLIERS).map(([key, item]) => (
                    <option key={key} value={key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="macro-goal"
                  className="block text-xs text-[#9CA3B5] mb-1.5"
                >
                  Goal
                </label>
                <select
                  id="macro-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value as FitnessGoal)}
                  className={inputClass}
                >
                  <option value="fat_loss">Fat Loss (−450 kcal)</option>
                  <option value="maintain">Maintain & Tone</option>
                  <option value="muscle_gain">Lean Muscle Gain (+300 kcal)</option>
                </select>
              </div>
            </div>

            {/* Result Cards */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#0A0F1E]/90 border border-[#D4A373]/40 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-[#D4A373]">
                  Daily Target
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#F7F3EE] tabular-nums">
                  {macroResult.targetCalories}
                </p>
                <p className="text-[11px] text-[#9CA3B5]">kcal / day</p>
              </div>

              <div className="rounded-xl bg-[#0A0F1E]/90 border border-[#1F2A44] p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-[#9CA3B5]">
                  Protein
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#5EEAD4] tabular-nums">
                  {macroResult.proteinGrams}g
                </p>
                <p className="text-[11px] text-[#9CA3B5]">Muscle repair</p>
              </div>

              <div className="rounded-xl bg-[#0A0F1E]/90 border border-[#1F2A44] p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-[#9CA3B5]">
                  Carbs
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#F7F3EE] tabular-nums">
                  {macroResult.carbsGrams}g
                </p>
                <p className="text-[11px] text-[#9CA3B5]">Training fuel</p>
              </div>

              <div className="rounded-xl bg-[#0A0F1E]/90 border border-[#1F2A44] p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-[#9CA3B5]">
                  Healthy Fats
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#F0D3B5] tabular-nums">
                  {macroResult.fatsGrams}g
                </p>
                <p className="text-[11px] text-[#9CA3B5]">Hormone health</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#1F2A44] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#9CA3B5] flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
              <span>
                Estimates only—not medical advice. BMR {macroResult.bmr} kcal ·
                Maintenance {macroResult.maintenanceCalories} kcal.
              </span>
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onRequestPlan('Elite Coaching')}
            >
              Get a personalised plan
            </Button>
          </div>
        </Card>
      </div>
    </Section>
  );
}
