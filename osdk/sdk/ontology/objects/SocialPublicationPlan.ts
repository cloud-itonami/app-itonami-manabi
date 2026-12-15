import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LearnerSession } from './LearnerSession.js';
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

export namespace SocialPublicationPlan {
  export type PropertyKeys =
    | 'antiAddictionGatePassed'
    | 'artifactType'
    | 'createdAt'
    | 'currentState'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'learnerDid'
    | 'planId'
    | 'privacyGatePassed'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceSession: $SingleLinkAccessor<LearnerSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AntiAddictionGatePassed'
     */
    readonly antiAddictionGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactType'
     */
    readonly artifactType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentState'
     */
    readonly currentState: $PropType['string'] | undefined;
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
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PrivacyGatePassed'
     */
    readonly privacyGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SocialPublicationPlan, SocialPublicationPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SocialPublicationPlan.Props = keyof SocialPublicationPlan.Props,
  > = $Osdk.Instance<SocialPublicationPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SocialPublicationPlan.Props = keyof SocialPublicationPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SocialPublicationPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SocialPublicationPlan';
  primaryKeyApiName: 'planId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SocialPublicationPlan.ObjectSet;
    props: SocialPublicationPlan.Props;
    linksType: SocialPublicationPlan.Links;
    strictProps: SocialPublicationPlan.StrictProps;
    requiredProps: 'planId';
    apiName: 'SocialPublicationPlan';
    description: 'A state machine for planning and gating social publication of learning artifacts, subject to privacy and anti-addiction review.';
    displayName: 'Social Publication Plan';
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
      sourceSession: $ObjectMetadata.Link<LearnerSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'planId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AntiAddictionGatePassed'
       */
      antiAddictionGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactType'
       */
      artifactType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentState'
       */
      currentState: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrivacyGatePassed'
       */
      privacyGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SocialPublicationPlan';
    status: 'ACTIVE';
    titleProperty: 'planId';
    type: 'object';
    visibility: undefined;
  };
}

export const SocialPublicationPlan = {
  type: 'object',
  apiName: 'SocialPublicationPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'planId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SocialPublicationPlan',
  },
} satisfies SocialPublicationPlan & { internalDoNotUseMetadata: { rid: string } } as SocialPublicationPlan;
