import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CurriculumCell } from './CurriculumCell.js';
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
    | 'cellId'
    | 'createdAt'
    | 'domainReviewCompleted'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'learnerDid'
    | 'practiceQuestionsCompleted'
    | 'prepSessionId'
    | 'selfAssessmentScore'
    | 'targetCertType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingCell: $SingleLinkAccessor<CurriculumCell>;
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
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainReviewCompleted'
     */
    readonly domainReviewCompleted: $PropType['boolean'] | undefined;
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
     *   display name: 'LearnerDid'
     */
    readonly learnerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeQuestionsCompleted'
     */
    readonly practiceQuestionsCompleted: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrepSessionId'
     */
    readonly prepSessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SelfAssessmentScore'
     */
    readonly selfAssessmentScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCertType'
     */
    readonly targetCertType: $PropType['string'] | undefined;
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
    description: 'A scaffolded session for certificate preparation, encompassing domain review, personal material import, practice questions, and self-assessment.';
    displayName: 'Certificate Preparation Session';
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
      governingCell: $ObjectMetadata.Link<CurriculumCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'prepSessionId';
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
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainReviewCompleted'
       */
      domainReviewCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LearnerDid'
       */
      learnerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeQuestionsCompleted'
       */
      practiceQuestionsCompleted: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrepSessionId'
       */
      prepSessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SelfAssessmentScore'
       */
      selfAssessmentScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCertType'
       */
      targetCertType: $PropertyDef<'string', 'nullable', 'single'>;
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
