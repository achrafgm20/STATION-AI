export type WizardData = {
  idea: string;
  location: string;
  lastIdea?: string;
  lastLocation?: string;
  lastStrategyInputs?: {
    idea: string;
    location: string;
    problem: string;
    target: string;
    solution: string;
    offer: string;
  };
  lastUniquePointsInputs?: {
    idea: string;
    location: string;
  };
  lastBusinessNamesInputs?: {
    idea: string;
    location: string;
    uniquePoints: string[];
  };
  lastConceptInputs?: {
    idea: string;
    location: string;
    uniquePoints: string[];
    name: string;
  };
  clarification: {
    problem: string;
    target: string;
    solution: string;
    offer: string;
  } | null;
  strategy: {
    bmc: {
      partners: string;
      activities: string;
      resources: string;
      valueProp: string;
      relations: string;
      channels: string;
      segments: string;
      costs: string;
      revenues: string;
    };
    marketStudy: {
      opportunities: string;
      competitors: string;
      keyFigures: string;
      partnerships: string;
    };
    financialPlan: {
      startupCapital: string;
      expenses: string[];
      revenueGoal: string;
      breakEven: string;
    };
    financialOptions?: {
      name: string;
      startupCapital: string;
      expenses: string[];
      revenueGoal: string;
      breakEven: string;
    }[];
    marketingStrategy: {
      channels: string[];
      launchPlan: string;
      targetClientDescription: string;
    };
    nextActions?: string[];
  } | null;
  landingPageCode?: string;
  deployedUrl?: string;
  relativePath?: string;
  reportUrl?: string;
  uniquePoints: string[];
  name: string;
  userProfile?: {
    fullName: string;
    email: string;
    whatsapp: string;
    status: string;
    referral: string;
    expectation: string[];
  };
};
