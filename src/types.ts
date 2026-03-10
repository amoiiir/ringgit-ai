export interface CardRecommendation {
  cardName: string;
  bank: string;
  minimumIncome: number;
  keyBenefits: string[];
  annualFee: string;
  whyThisCard: string;
  ringgitPlusUrl: string;
  cardImageURL: string;
  cardBenefitsDescription: string;
}

export interface UserProfile {
  category: 'fresh_graduate' | 'benefit_seeker' | 'big_spender';
  monthlyIncome: string;
  spendingHabits: string[];
  primaryGoal: string;
}
