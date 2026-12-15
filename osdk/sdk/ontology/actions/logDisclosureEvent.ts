import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDisclosureEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureId: {
      displayName: 'DisclosureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosureScope: {
      displayName: 'DisclosureScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    disclosureTimestamp: {
      displayName: 'DisclosureTimestamp';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    taskId: {
      displayName: 'TaskId';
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
    visitorId: {
      displayName: 'VisitorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an auditable disclosure record when information is shared with a visitor.
   */
  export interface Params {
    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureId: ActionParam.PrimitiveType<'string'>;

    readonly disclosureScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly disclosureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitorId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an auditable disclosure record when information is shared with a visitor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDisclosureEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDisclosureEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an auditable disclosure record when information is shared with a visitor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureId
 * @param {ActionParam.PrimitiveType<"string">} [disclosureScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosureTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} visitorId
 */
export interface logDisclosureEvent extends ActionDefinition<logDisclosureEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDisclosureEvent';
    description: 'Appends an auditable disclosure record when information is shared with a visitor.';
    displayName: 'Log Disclosure Event';
    modifiedEntities: {
      DisclosureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logDisclosureEvent.ParamsDefinition;
    rid: 'ri.action.log-disclosure-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-disclosure-event';

    signatures: logDisclosureEvent.Signatures;
  };
  apiName: 'logDisclosureEvent';
  type: 'action';
  unsanitizedApiName: 'log-disclosure-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDisclosureEvent: logDisclosureEvent = {
  apiName: 'logDisclosureEvent',
  type: 'action',
  unsanitizedApiName: 'log-disclosure-event',
  osdkMetadata: $osdkMetadata,
};
