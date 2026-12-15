import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CurriculumCell } from './CurriculumCell.js';
import type { SkillAttestation } from './SkillAttestation.js';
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

export namespace LearnerSession {
  export type PropertyKeys =
    | 'cellId'
    | 'completionStatus'
    | 'createdAt'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'endedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'learnerDid'
    | 'sessionId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: SkillAttestation.ObjectSet;
    readonly cell: $SingleLinkAccessor<CurriculumCell>;
    readonly publicationPlans: SocialPublicationPlan.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletionStatus'
     */
    readonly completionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndedAt'
     */
    readonly endedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LearnerDid'
     */
    readonly learnerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LearnerSession, LearnerSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LearnerSession.Props = keyof LearnerSession.Props,
  > = $Osdk.Instance<LearnerSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LearnerSession.Props = keyof LearnerSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LearnerSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LearnerSession';
  primaryKeyApiName: 'sessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LearnerSession.ObjectSet;
    props: LearnerSession.Props;
    linksType: LearnerSession.Links;
    strictProps: LearnerSession.StrictProps;
    requiredProps: 'sessionId';
    apiName: 'LearnerSession';
    description: 'A time-bounded learning interaction within a curriculum cell, tracked via learningSessionAttestation lexicon.';
    displayName: 'Learner Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestations: $ObjectMetadata.Link<SkillAttestation, true>;
      cell: $ObjectMetadata.Link<CurriculumCell, false>;
      publicationPlans: $ObjectMetadata.Link<SocialPublicationPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletionStatus'
       */
      completionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndedAt'
       */
      endedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LearnerDid'
       */
      learnerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.LearnerSession';
    status: 'ACTIVE';
    titleProperty: 'sessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const LearnerSession = {
  type: 'object',
  apiName: 'LearnerSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LearnerSession',
  },
} satisfies LearnerSession & { internalDoNotUseMetadata: { rid: string } } as LearnerSession;
