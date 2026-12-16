export const REPO_FULL_NAME = "cloud-itonami/app-itonami-manabi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-manabi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manabieducationontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiManabi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manabi Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the manabi lifelong-learning actor, covering curriculum cells, learner sessions, skill attestations, certificate-preparation sessions, and social publication plans." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "manabiEducationOntologyToRepositoryAnchor",
    "fromObject": "CurriculumCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "manabiEducationOntologyToCanonicalParent",
    "fromObject": "CurriculumCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "CharterUnderstandingAttestation": "charterAttestationId"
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
  "submit-publication-plan": {
    "objectType": "SocialPublicationPlan",
    "primaryKey": "planId"
  },
  "approve-publication-plan": {
    "objectType": "SocialPublicationPlan",
    "primaryKey": "planId"
  },
  "advance-cert-prep-session": {
    "objectType": "CertPrepSession",
    "primaryKey": "prepSessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
