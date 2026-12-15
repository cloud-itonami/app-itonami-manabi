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

export namespace CharterUnderstandingAttestation {
  export type PropertyKeys =
    | 'charterAttestId'
    | 'charterVersion'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCurrent'
    | 'learnerDid'
    | 'understoodAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportedCells: CurriculumCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CharterAttestId'
     */
    readonly charterAttestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CharterVersion'
     */
    readonly charterVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LearnerDid'
     */
    readonly learnerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnderstoodAt'
     */
    readonly understoodAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<
    CharterUnderstandingAttestation,
    CharterUnderstandingAttestation.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharterUnderstandingAttestation.Props = keyof CharterUnderstandingAttestation.Props,
  > = $Osdk.Instance<CharterUnderstandingAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharterUnderstandingAttestation.Props = keyof CharterUnderstandingAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CharterUnderstandingAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CharterUnderstandingAttestation';
  primaryKeyApiName: 'charterAttestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CharterUnderstandingAttestation.ObjectSet;
    props: CharterUnderstandingAttestation.Props;
    linksType: CharterUnderstandingAttestation.Links;
    strictProps: CharterUnderstandingAttestation.StrictProps;
    requiredProps: 'charterAttestId';
    apiName: 'CharterUnderstandingAttestation';
    description: 'An attestation that a learner has understood the civics charter, conforming to the charterUnderstandingAttestation lexicon.';
    displayName: 'Charter Understanding Attestation';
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
      supportedCells: $ObjectMetadata.Link<CurriculumCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'charterAttestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CharterAttestId'
       */
      charterAttestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharterVersion'
       */
      charterVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LearnerDid'
       */
      learnerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnderstoodAt'
       */
      understoodAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CharterUnderstandingAttestation';
    status: 'ACTIVE';
    titleProperty: 'charterAttestId';
    type: 'object';
    visibility: undefined;
  };
}

export const CharterUnderstandingAttestation = {
  type: 'object',
  apiName: 'CharterUnderstandingAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'charterAttestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CharterUnderstandingAttestation',
  },
} satisfies CharterUnderstandingAttestation & {
  internalDoNotUseMetadata: { rid: string };
} as CharterUnderstandingAttestation;
