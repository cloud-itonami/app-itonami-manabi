import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-manabi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCurriculumCell = defineObject({
  apiName: "CurriculumCell",
  displayName: "Curriculum Cell",
  pluralDisplayName: "Curriculum Cells",
  description: "A self-contained learning domain (literacy, numeracy, civics, vocational, lifelong inquiry, cert-prep) governed by a cell declaration in contracts/cells/.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    domainCategory: str(),
    isActive: bool(),
    lastModified: ts(),
    charterAttestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLearnerSession = defineObject({
  apiName: "LearnerSession",
  displayName: "Learner Session",
  pluralDisplayName: "Learner Sessions",
  description: "A time-bounded learning interaction within a curriculum cell, tracked via learningSessionAttestation lexicon.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    learnerDid: str(),
    startedAt: ts(),
    endedAt: ts(),
    durationMinutes: int(),
    completionStatus: str(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillAttestation = defineObject({
  apiName: "SkillAttestation",
  displayName: "Skill Attestation",
  pluralDisplayName: "Skill Attestations",
  description: "A verified attestation of skill mastery within a domain, conforming to the skillAttestation lexicon.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    learnerDid: str(),
    skillDomain: str(),
    masteryLevel: str(),
    issuedAt: ts(),
    isVerified: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertPrepSession = defineObject({
  apiName: "CertPrepSession",
  displayName: "Certificate Preparation Session",
  pluralDisplayName: "Certificate Preparation Sessions",
  description: "A scaffolded session for certificate preparation, encompassing domain review, personal material import, practice questions, and self-assessment.",
  primaryKeyPropertyApiName: "prepSessionId",
  titlePropertyApiName: "prepSessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    prepSessionId: str(),
    learnerDid: str(),
    targetCertType: str(),
    domainReviewCompleted: bool(),
    practiceQuestionsCompleted: int(),
    selfAssessmentScore: dbl(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublicationPlan = defineObject({
  apiName: "SocialPublicationPlan",
  displayName: "Social Publication Plan",
  pluralDisplayName: "Social Publication Plans",
  description: "A state machine for planning and gating social publication of learning artifacts, subject to privacy and anti-addiction review.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    learnerDid: str(),
    artifactType: str(),
    currentState: str(),
    privacyGatePassed: bool(),
    antiAddictionGatePassed: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterUnderstandingAttestation = defineObject({
  apiName: "CharterUnderstandingAttestation",
  displayName: "Charter Understanding Attestation",
  pluralDisplayName: "Charter Understanding Attestations",
  description: "An attestation that a learner has understood the civics charter, conforming to the charterUnderstandingAttestation lexicon.",
  primaryKeyPropertyApiName: "charterAttestId",
  titlePropertyApiName: "charterAttestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterAttestId: str(),
    learnerDid: str(),
    charterVersion: str(),
    understoodAt: ts(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellContainsSession = defineLink({
  apiName: "cellContainsSession",
  one: {
    object: objCurriculumCell,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLearnerSession,
    metadata: {
      apiName: "cell",
      displayName: "cell",
      pluralDisplayName: "cell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkSessionProducesAttestation = defineLink({
  apiName: "sessionProducesAttestation",
  one: {
    object: objLearnerSession,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillAttestation,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkCellGovernsCertPrep = defineLink({
  apiName: "cellGovernsCertPrep",
  one: {
    object: objCurriculumCell,
    metadata: {
      apiName: "prepSessions",
      displayName: "prepSessions",
      pluralDisplayName: "prepSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertPrepSession,
    metadata: {
      apiName: "governingCell",
      displayName: "governingCell",
      pluralDisplayName: "governingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkSessionFeedsPublication = defineLink({
  apiName: "sessionFeedsPublication",
  one: {
    object: objLearnerSession,
    metadata: {
      apiName: "publicationPlans",
      displayName: "publicationPlans",
      pluralDisplayName: "publicationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublicationPlan,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkCharterAttestationSupportsCell = defineLink({
  apiName: "charterAttestationSupportsCell",
  one: {
    object: objCharterUnderstandingAttestation,
    metadata: {
      apiName: "supportedCells",
      displayName: "supportedCells",
      pluralDisplayName: "supportedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumCell,
    metadata: {
      apiName: "attestation",
      displayName: "attestation",
      pluralDisplayName: "attestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterAttestId",
});

export const actionOpenLearnerSession = defineCreateObjectAction({
  objectType: objLearnerSession,
  apiName: "open-learner-session",
  displayName: "Open Learner Session",
  description: "Opens a new learner session within a curriculum cell, recording start time and learner DID.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    learnerDid: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseLearnerSession = defineCreateObjectAction({
  objectType: objLearnerSession,
  apiName: "close-learner-session",
  displayName: "Close Learner Session",
  description: "Closes an active learner session, computing duration and setting completion status.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    learnerDid: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSkillAttestation = defineCreateObjectAction({
  objectType: objSkillAttestation,
  apiName: "issue-skill-attestation",
  displayName: "Issue Skill Attestation",
  description: "Issues a new skill attestation for a learner based on completed session evidence.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    learnerDid: reqStr(),
    skillDomain: reqStr(),
    masteryLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCertPrepSession = defineCreateObjectAction({
  objectType: objCertPrepSession,
  apiName: "advance-cert-prep-session",
  displayName: "Advance Certificate Prep Session",
  description: "Advances a certificate preparation session through its sub-cells (domain review, practice, self-assessment).",
  status: "active",
  parameterConfiguration: {
    prepSessionId: reqStr(),
    learnerDid: reqStr(),
    targetCertType: reqStr(),
    domainReviewCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPublicationPlan = defineCreateObjectAction({
  objectType: objSocialPublicationPlan,
  apiName: "submit-publication-plan",
  displayName: "Submit Publication Plan",
  description: "Submits a social publication plan for review, transitioning state from draft to pending_review.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    learnerDid: reqStr(),
    artifactType: reqStr(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePublicationPlan = defineCreateObjectAction({
  objectType: objSocialPublicationPlan,
  apiName: "approve-publication-plan",
  displayName: "Approve Publication Plan",
  description: "Approves a publication plan after privacy and anti-addiction gates are cleared.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    learnerDid: reqStr(),
    artifactType: reqStr(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
