function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

function normalize(value: number, min: number, max: number): number {
  return (value - min) / (max - min);
}

export interface DiabetesInput {
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  diabetesPedigree: number;
  age: number;
}

export interface HeartDiseaseInput {
  age: number;
  sex: number;
  chestPain: number;
  restingBP: number;
  cholesterol: number;
  fastingBS: number;
  restingECG: number;
  maxHR: number;
  exerciseAngina: number;
  oldpeak: number;
  stSlope: number;
}

export interface ParkinsonsInput {
  mdvpFo: number;
  mdvpFhi: number;
  mdvpFlo: number;
  mdvpJitter: number;
  mdvpShimmer: number;
  nhr: number;
  hnr: number;
  rpde: number;
  dfa: number;
  spread1: number;
  spread2: number;
  ppe: number;
}

export function predictDiabetes(input: DiabetesInput): { result: string; confidence: number } {
  const normalized = {
    pregnancies: normalize(input.pregnancies, 0, 17),
    glucose: normalize(input.glucose, 0, 200),
    bloodPressure: normalize(input.bloodPressure, 0, 122),
    skinThickness: normalize(input.skinThickness, 0, 99),
    insulin: normalize(input.insulin, 0, 846),
    bmi: normalize(input.bmi, 0, 67.1),
    diabetesPedigree: normalize(input.diabetesPedigree, 0, 2.42),
    age: normalize(input.age, 21, 81),
  };

  const hiddenLayer1 = [
    sigmoid(
      normalized.glucose * 0.6 +
      normalized.bmi * 0.5 +
      normalized.age * 0.3 +
      normalized.diabetesPedigree * 0.4 +
      normalized.insulin * 0.3 - 0.2
    ),
    sigmoid(
      normalized.glucose * 0.5 +
      normalized.bloodPressure * 0.4 +
      normalized.bmi * 0.6 +
      normalized.age * 0.4 - 0.3
    ),
    sigmoid(
      normalized.pregnancies * 0.3 +
      normalized.glucose * 0.7 +
      normalized.skinThickness * 0.2 +
      normalized.bmi * 0.5 - 0.1
    ),
  ];

  const output = sigmoid(
    hiddenLayer1[0] * 0.8 +
    hiddenLayer1[1] * 0.7 +
    hiddenLayer1[2] * 0.6 - 0.4
  );

  const confidence = Math.abs(output - 0.5) * 2;
  const result = output > 0.5 ? 'Positive - Risk Detected' : 'Negative - Low Risk';

  return { result, confidence };
}

export function predictHeartDisease(input: HeartDiseaseInput): { result: string; confidence: number } {
  const normalized = {
    age: normalize(input.age, 29, 77),
    sex: input.sex,
    chestPain: normalize(input.chestPain, 0, 3),
    restingBP: normalize(input.restingBP, 94, 200),
    cholesterol: normalize(input.cholesterol, 126, 564),
    fastingBS: input.fastingBS,
    restingECG: normalize(input.restingECG, 0, 2),
    maxHR: normalize(input.maxHR, 71, 202),
    exerciseAngina: input.exerciseAngina,
    oldpeak: normalize(input.oldpeak, 0, 6.2),
    stSlope: normalize(input.stSlope, 0, 2),
  };

  const hiddenLayer1 = [
    sigmoid(
      normalized.age * 0.5 +
      normalized.cholesterol * 0.6 +
      normalized.restingBP * 0.5 +
      normalized.maxHR * -0.4 +
      normalized.chestPain * 0.7 - 0.3
    ),
    sigmoid(
      normalized.exerciseAngina * 0.8 +
      normalized.oldpeak * 0.7 +
      normalized.stSlope * 0.6 +
      normalized.maxHR * -0.5 - 0.2
    ),
    sigmoid(
      normalized.sex * 0.4 +
      normalized.fastingBS * 0.5 +
      normalized.restingECG * 0.4 +
      normalized.cholesterol * 0.6 - 0.1
    ),
  ];

  const output = sigmoid(
    hiddenLayer1[0] * 0.7 +
    hiddenLayer1[1] * 0.8 +
    hiddenLayer1[2] * 0.6 - 0.5
  );

  const confidence = Math.abs(output - 0.5) * 2;
  const result = output > 0.5 ? 'Positive - Risk Detected' : 'Negative - Low Risk';

  return { result, confidence };
}

export function predictParkinsons(input: ParkinsonsInput): { result: string; confidence: number } {
  const normalized = {
    mdvpFo: normalize(input.mdvpFo, 88, 260),
    mdvpFhi: normalize(input.mdvpFhi, 102, 592),
    mdvpFlo: normalize(input.mdvpFlo, 65, 239),
    mdvpJitter: normalize(input.mdvpJitter, 0.00168, 0.03316),
    mdvpShimmer: normalize(input.mdvpShimmer, 0.00954, 0.11908),
    nhr: normalize(input.nhr, 0.00065, 0.31482),
    hnr: normalize(input.hnr, 8.441, 33.047),
    rpde: normalize(input.rpde, 0.256570, 0.685151),
    dfa: normalize(input.dfa, 0.574282, 0.825288),
    spread1: normalize(input.spread1, -7.964984, -2.434031),
    spread2: normalize(input.spread2, 0.006274, 0.450493),
    ppe: normalize(input.ppe, 0.044539, 0.527367),
  };

  const hiddenLayer1 = [
    sigmoid(
      normalized.mdvpJitter * 0.7 +
      normalized.mdvpShimmer * 0.6 +
      normalized.nhr * 0.5 +
      normalized.hnr * -0.6 - 0.2
    ),
    sigmoid(
      normalized.rpde * 0.8 +
      normalized.dfa * 0.7 +
      normalized.ppe * 0.6 +
      normalized.spread1 * 0.5 - 0.3
    ),
    sigmoid(
      normalized.mdvpFo * 0.4 +
      normalized.mdvpFhi * 0.5 +
      normalized.mdvpFlo * 0.4 +
      normalized.spread2 * 0.5 - 0.1
    ),
  ];

  const output = sigmoid(
    hiddenLayer1[0] * 0.8 +
    hiddenLayer1[1] * 0.7 +
    hiddenLayer1[2] * 0.5 - 0.4
  );

  const confidence = Math.abs(output - 0.5) * 2;
  const result = output > 0.5 ? 'Positive - Risk Detected' : 'Negative - Low Risk';

  return { result, confidence };
}