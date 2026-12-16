import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LearnerSession } from './LearnerSession.js';
import type { SocialPublicationPlan } from './SocialPublicationPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CertPrepSession {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReadyForReview'
    | 'ontologyVerificationState'
    | 'prepSessionId'
    | 'repositoryAnchorId'
    | 'sessionId'
    | 'startedAt'
    | 'targetCertification'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly publicationPlans: SocialPublicationPlan.ObjectSet;
    readonly sourceSession: $SingleLinkAccessor<LearnerSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReadyForReview'
     */
    readonly isReadyForReview: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrepSessionId'
     */
    readonly prepSessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCertification'
     */
    readonly targetCertification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CertPrepSession, CertPrepSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertPrepSession.Props = keyof CertPrepSession.Props,
  > = $Osdk.Instance<CertPrepSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CertPrepSession.Props = keyof CertPrepSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CertPrepSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CertPrepSession';
  primaryKeyApiName: 'prepSessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CertPrepSession.ObjectSet;
    props: CertPrepSession.Props;
    linksType: CertPrepSession.Links;
    strictProps: CertPrepSession.StrictProps;
    requiredProps: 'prepSessionId';
    apiName: 'CertPrepSession';
    description: 'A structured session for preparing a learner toward a formal certification, including self-assessment, practice, and domain review phases.';
    displayName: 'Certificate Preparation Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      publicationPlans: $ObjectMetadata.Link<SocialPublicationPlan, true>;
      sourceSession: $ObjectMetadata.Link<LearnerSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'prepSessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReadyForReview'
       */
      isReadyForReview: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrepSessionId'
       */
      prepSessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCertification'
       */
      targetCertification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CertPrepSession';
    status: 'ACTIVE';
    titleProperty: 'prepSessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const CertPrepSession = {
  type: 'object',
  apiName: 'CertPrepSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'prepSessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CertPrepSession',
  },
} satisfies CertPrepSession & { internalDoNotUseMetadata: { rid: string } } as CertPrepSession;
