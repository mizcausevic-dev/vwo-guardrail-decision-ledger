export const snapshot = {
  platform: "VWO",
  title: "VWO Guardrail Decision Ledger",
  domain: "Experiment governance",
  boardQuestion: "Which VWO experiments should launch, pause, or require more evidence before revenue exposure grows?",
  liveSurface: "https://vwo.kineticgain.com/",
  signals: [
  {
    "Confidence": 88,
    "Owner": "Growth analytics",
    "Recoverable": 0,
    "Severity": 83,
    "Action": "Attach guardrail metric before launch",
    "Name": "Primary metric without guardrail",
    "Area": "measurement"
  },
  {
    "Confidence": 84,
    "Owner": "Experimentation lead",
    "Recoverable": 13000,
    "Severity": 76,
    "Action": "Reset holdout and exclude internal traffic",
    "Name": "Holdout contamination",
    "Area": "experiment integrity"
  },
  {
    "Confidence": 80,
    "Owner": "Growth ops",
    "Recoverable": 0,
    "Severity": 70,
    "Action": "Require approval evidence before traffic ramp",
    "Name": "Revenue-impacting variant without legal review",
    "Area": "release"
  }
]
};
