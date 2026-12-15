import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPublicationPlan {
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
   * Submits a social publication plan for review, transitioning state from draft to pending_review.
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
     * Submits a social publication plan for review, transitioning state from draft to pending_review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPublicationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPublicationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a social publication plan for review, transitioning state from draft to pending_review.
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
export interface submitPublicationPlan extends ActionDefinition<submitPublicationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPublicationPlan';
    description: 'Submits a social publication plan for review, transitioning state from draft to pending_review.';
    displayName: 'Submit Publication Plan';
    modifiedEntities: {
      SocialPublicationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPublicationPlan.ParamsDefinition;
    rid: 'ri.action.submit-publication-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-publication-plan';

    signatures: submitPublicationPlan.Signatures;
  };
  apiName: 'submitPublicationPlan';
  type: 'action';
  unsanitizedApiName: 'submit-publication-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPublicationPlan: submitPublicationPlan = {
  apiName: 'submitPublicationPlan',
  type: 'action',
  unsanitizedApiName: 'submit-publication-plan',
  osdkMetadata: $osdkMetadata,
};
