export const REPO_FULL_NAME = "cloud-itonami/app-itonami-manabi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-manabi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manabieducationontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiManabi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manabi Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for the manabi lifelong-learning actor, modeling curriculum cells, learner sessions, skill attestations, certificate preparation, and social publication planning within the" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manabi-education-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CurriculumCell": "cellId",
  "LearnerSession": "sessionId",
  "SkillAttestation": "attestationId",
  "CertPrepSession": "prepSessionId",
  "SocialPublicationPlan": "planId",
  "CharterUnderstandingAttestation": "charterAttestId"
} as const;
export const ACTION_BINDINGS = {
  "open-learner-session": {
    "objectType": "LearnerSession",
    "primaryKey": "sessionId"
  },
  "close-learner-session": {
    "objectType": "LearnerSession",
    "primaryKey": "sessionId"
  },
  "issue-skill-attestation": {
    "objectType": "SkillAttestation",
    "primaryKey": "attestationId"
  },
  "advance-cert-prep-session": {
    "objectType": "CertPrepSession",
    "primaryKey": "prepSessionId"
  },
  "submit-publication-plan": {
    "objectType": "SocialPublicationPlan",
    "primaryKey": "planId"
  },
  "approve-publication-plan": {
    "objectType": "SocialPublicationPlan",
    "primaryKey": "planId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
