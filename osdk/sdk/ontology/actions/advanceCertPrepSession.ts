import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceCertPrepSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainReviewCompleted: {
      displayName: 'DomainReviewCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    practiceQuestionsCompleted: {
      displayName: 'PracticeQuestionsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    prepSessionId: {
      displayName: 'PrepSessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    selfAssessmentScore: {
      displayName: 'SelfAssessmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetCertType: {
      displayName: 'TargetCertType';
      multiplicity: false;
      nullable: false;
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
   * Advances a certificate preparation session through its sub-cells (domain review, practice, self-assessment).
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainReviewCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly learnerDid: ActionParam.PrimitiveType<'string'>;

    readonly practiceQuestionsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly prepSessionId: ActionParam.PrimitiveType<'string'>;

    readonly selfAssessmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetCertType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances a certificate preparation session through its sub-cells (domain review, practice, self-assessment).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceCertPrepSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceCertPrepSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances a certificate preparation session through its sub-cells (domain review, practice, self-assessment).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} domainReviewCompleted
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} learnerDid
 * @param {ActionParam.PrimitiveType<"integer">} [practiceQuestionsCompleted]
 * @param {ActionParam.PrimitiveType<"string">} prepSessionId
 * @param {ActionParam.PrimitiveType<"double">} [selfAssessmentScore]
 * @param {ActionParam.PrimitiveType<"string">} targetCertType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceCertPrepSession extends ActionDefinition<advanceCertPrepSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceCertPrepSession';
    description: 'Advances a certificate preparation session through its sub-cells (domain review, practice, self-assessment).';
    displayName: 'Advance Certificate Prep Session';
    modifiedEntities: {
      CertPrepSession: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceCertPrepSession.ParamsDefinition;
    rid: 'ri.action.advance-cert-prep-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-cert-prep-session';

    signatures: advanceCertPrepSession.Signatures;
  };
  apiName: 'advanceCertPrepSession';
  type: 'action';
  unsanitizedApiName: 'advance-cert-prep-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceCertPrepSession: advanceCertPrepSession = {
  apiName: 'advanceCertPrepSession',
  type: 'action',
  unsanitizedApiName: 'advance-cert-prep-session',
  osdkMetadata: $osdkMetadata,
};
