import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performVisitorCheckIn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkInConfidence: {
      displayName: 'CheckInConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    identityVerified: {
      displayName: 'IdentityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    visitorId: {
      displayName: 'VisitorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitorName: {
      displayName: 'VisitorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitPurpose: {
      displayName: 'VisitPurpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new visitor record when the desk robot completes identity verification and logs the check-in.
   */
  export interface Params {
    readonly checkInConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly checkInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitorId: ActionParam.PrimitiveType<'string'>;

    readonly visitorName: ActionParam.PrimitiveType<'string'>;

    readonly visitPurpose: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new visitor record when the desk robot completes identity verification and logs the check-in.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performVisitorCheckIn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performVisitorCheckIn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new visitor record when the desk robot completes identity verification and logs the check-in.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [checkInConfidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [identityVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} visitorId
 * @param {ActionParam.PrimitiveType<"string">} visitorName
 * @param {ActionParam.PrimitiveType<"string">} visitPurpose
 */
export interface performVisitorCheckIn extends ActionDefinition<performVisitorCheckIn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performVisitorCheckIn';
    description: 'Creates a new visitor record when the desk robot completes identity verification and logs the check-in.';
    displayName: 'Perform Visitor Check-In';
    modifiedEntities: {
      VisitorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: performVisitorCheckIn.ParamsDefinition;
    rid: 'ri.action.perform-visitor-check-in';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-visitor-check-in';

    signatures: performVisitorCheckIn.Signatures;
  };
  apiName: 'performVisitorCheckIn';
  type: 'action';
  unsanitizedApiName: 'perform-visitor-check-in';
  osdkMetadata: typeof $osdkMetadata;
}

export const performVisitorCheckIn: performVisitorCheckIn = {
  apiName: 'performVisitorCheckIn',
  type: 'action',
  unsanitizedApiName: 'perform-visitor-check-in',
  osdkMetadata: $osdkMetadata,
};
