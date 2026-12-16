import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCurriculumCell = defineObject({
  apiName: "CurriculumCell",
  displayName: "Curriculum Cell",
  pluralDisplayName: "Curriculum Cells",
  description: "A self-contained learning domain (literacy, numeracy, civics, vocational, lifelong inquiry) within the manabi education actor.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    cellCategory: str(),
    isActive: bool(),
    lastModified: ts(),
    charterAttestationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLearnerSession = defineObject({
  apiName: "LearnerSession",
  displayName: "Learner Session",
  pluralDisplayName: "Learner Sessions",
  description: "A time-bounded learning session opened by a learner within a curriculum cell, tracking progress and engagement.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    learnerDid: str(),
    startedAt: ts(),
    closedAt: ts(),
    engagementScore: dbl(),
    isCompleted: bool(),
    cellId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillAttestation = defineObject({
  apiName: "SkillAttestation",
  displayName: "Skill Attestation",
  pluralDisplayName: "Skill Attestations",
  description: "A cryptographically verifiable attestation of a specific skill mastered by a learner, issued upon session completion.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    skillName: str(),
    proficiencyLevel: str(),
    issuedAt: ts(),
    sessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertPrepSession = defineObject({
  apiName: "CertPrepSession",
  displayName: "Certificate Preparation Session",
  pluralDisplayName: "Certificate Preparation Sessions",
  description: "A structured session for preparing a learner toward a formal certification, including self-assessment, practice, and domain review phases.",
  primaryKeyPropertyApiName: "prepSessionId",
  titlePropertyApiName: "prepSessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    prepSessionId: str(),
    targetCertification: str(),
    currentPhase: str(),
    startedAt: ts(),
    isReadyForReview: bool(),
    sessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublicationPlan = defineObject({
  apiName: "SocialPublicationPlan",
  displayName: "Social Publication Plan",
  pluralDisplayName: "Social Publication Plans",
  description: "A governance-gated plan for publishing learner achievements or curriculum content to social channels, subject to privacy and review gates.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    plannedContent: str(),
    submittedAt: ts(),
    approvedAt: ts(),
    prepSessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterUnderstandingAttestation = defineObject({
  apiName: "CharterUnderstandingAttestation",
  displayName: "Charter Understanding Attestation",
  pluralDisplayName: "Charter Understanding Attestations",
  description: "An attestation that a learner has read and understood the civics charter governing the education actor.",
  primaryKeyPropertyApiName: "charterAttestationId",
  titlePropertyApiName: "charterAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterAttestationId: str(),
    learnerDid: str(),
    charterVersion: str(),
    attestedAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkSessionYieldsAttestation = defineLink({
  apiName: "sessionYieldsAttestation",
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

export const linkSessionFeedsCertPrep = defineLink({
  apiName: "sessionFeedsCertPrep",
  one: {
    object: objLearnerSession,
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
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkCertPrepTriggersPublication = defineLink({
  apiName: "certPrepTriggersPublication",
  one: {
    object: objCertPrepSession,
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
      apiName: "prepSession",
      displayName: "prepSession",
      pluralDisplayName: "prepSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "prepSessionId",
});

export const linkCharterGatesCellAccess = defineLink({
  apiName: "charterGatesCellAccess",
  one: {
    object: objCharterUnderstandingAttestation,
    metadata: {
      apiName: "gatedCells",
      displayName: "gatedCells",
      pluralDisplayName: "gatedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumCell,
    metadata: {
      apiName: "gatingAttestation",
      displayName: "gatingAttestation",
      pluralDisplayName: "gatingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterAttestationId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "manabiEducationOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "manabiEducationOntologyGovernedRecords",
      displayName: "manabiEducationOntologyGovernedRecords",
      pluralDisplayName: "manabiEducationOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "manabiEducationOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "manabiEducationOntologyDomainItems",
      displayName: "manabiEducationOntologyDomainItems",
      pluralDisplayName: "manabiEducationOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenLearnerSession = defineCreateObjectAction({
  objectType: objLearnerSession,
  apiName: "open-learner-session",
  displayName: "Open Learner Session",
  description: "Opens a new learner session within a curriculum cell, recording start time and learner identity.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    learnerDid: reqStr(),
    startedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Closes an active learner session, computing engagement score and marking completion status.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    learnerDid: reqStr(),
    startedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Issues a skill attestation for a learner upon successful completion of a learning session.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    skillName: reqStr(),
    proficiencyLevel: reqStr(),
    issuedAt: reqTs(),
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
  description: "Submits a social publication plan for governance review, recording submission timestamp.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    plannedContent: reqStr(),
    submittedAt: reqTs(),
    approvedAt: reqTs(),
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
  description: "Approves a submitted publication plan after privacy and egress gate checks.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    plannedContent: reqStr(),
    submittedAt: reqTs(),
    approvedAt: reqTs(),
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
  description: "Advances a certificate preparation session to the next phase (self-assessment → practice → personal-material → domain-review).",
  status: "active",
  parameterConfiguration: {
    prepSessionId: reqStr(),
    targetCertification: reqStr(),
    currentPhase: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
