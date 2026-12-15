import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePrintJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    jobTitle: {
      displayName: 'JobTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new print job entry and assigns it to the workshop schedule with priority and timing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobTitle: ActionParam.PrimitiveType<'string'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new print job entry and assigns it to the workshop schedule with priority and timing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePrintJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePrintJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new print job entry and assigns it to the workshop schedule with priority and timing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobTitle
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePrintJob extends ActionDefinition<schedulePrintJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePrintJob';
    description: 'Creates a new print job entry and assigns it to the workshop schedule with priority and timing.';
    displayName: 'Schedule Print Job';
    modifiedEntities: {
      PrintJob: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePrintJob.ParamsDefinition;
    rid: 'ri.action.schedule-print-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-print-job';

    signatures: schedulePrintJob.Signatures;
  };
  apiName: 'schedulePrintJob';
  type: 'action';
  unsanitizedApiName: 'schedule-print-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePrintJob: schedulePrintJob = {
  apiName: 'schedulePrintJob',
  type: 'action',
  unsanitizedApiName: 'schedule-print-job',
  osdkMetadata: $osdkMetadata,
};
