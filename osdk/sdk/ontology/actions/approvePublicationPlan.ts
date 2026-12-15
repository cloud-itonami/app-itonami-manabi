import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePublicationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    antiAddictionGatePassed: {
      displayName: 'AntiAddictionGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    learnerDid: {
      displayName: 'LearnerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    privacyGatePassed: {
      displayName: 'PrivacyGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a publication plan after privacy and anti-addiction gates are cleared.
   */
  export interface Params {
    readonly antiAddictionGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly learnerDid: ActionParam.PrimitiveType<'string'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly privacyGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a publication plan after privacy and anti-addiction gates are cleared.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePublicationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePublicationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a publication plan after privacy and anti-addiction gates are cleared.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [antiAddictionGatePassed]
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} learnerDid
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"boolean">} [privacyGatePassed]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePublicationPlan extends ActionDefinition<approvePublicationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePublicationPlan';
    description: 'Approves a publication plan after privacy and anti-addiction gates are cleared.';
    displayName: 'Approve Publication Plan';
    modifiedEntities: {
      SocialPublicationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePublicationPlan.ParamsDefinition;
    rid: 'ri.action.approve-publication-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-publication-plan';

    signatures: approvePublicationPlan.Signatures;
  };
  apiName: 'approvePublicationPlan';
  type: 'action';
  unsanitizedApiName: 'approve-publication-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePublicationPlan: approvePublicationPlan = {
  apiName: 'approvePublicationPlan',
  type: 'action',
  unsanitizedApiName: 'approve-publication-plan',
  osdkMetadata: $osdkMetadata,
};
