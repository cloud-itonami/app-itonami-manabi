<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-manabi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-manabi-v1`
- **Display Name**: Manabi Education Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `manabiEducationOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `manabiEducationOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CurriculumCell` (PK: `cellId`) — A self-contained learning domain (literacy, numeracy, civics, vocational, lifelong inquiry) within the manabi education actor.
- `LearnerSession` (PK: `sessionId`) — A time-bounded learning session opened by a learner within a curriculum cell, tracking progress and engagement.
- `SkillAttestation` (PK: `attestationId`) — A cryptographically verifiable attestation of a specific skill mastered by a learner, issued upon session completion.
- `CertPrepSession` (PK: `prepSessionId`) — A structured session for preparing a learner toward a formal certification, including self-assessment, practice, and domain review phases.
- `SocialPublicationPlan` (PK: `planId`) — A governance-gated plan for publishing learner achievements or curriculum content to social channels, subject to privacy and review gates.
- `CharterUnderstandingAttestation` (PK: `charterAttestationId`) — An attestation that a learner has read and understood the civics charter governing the education actor.
