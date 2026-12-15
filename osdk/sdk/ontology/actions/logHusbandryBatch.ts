import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHusbandryBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityType: {
      displayName: 'ActivityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchDate: {
      displayName: 'BatchDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    batchId: {
      displayName: 'BatchId';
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
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityRecorded: {
      displayName: 'QuantityRecorded';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    verifiedFlag: {
      displayName: 'VerifiedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Records a new husbandry activity batch (feeding, breeding, or health-check) against a facility.
   */
  export interface Params {
    readonly activityType: ActionParam.PrimitiveType<'string'>;

    readonly batchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityRecorded: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedFlag?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new husbandry activity batch (feeding, breeding, or health-check) against a facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHusbandryBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHusbandryBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new husbandry activity batch (feeding, breeding, or health-check) against a facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityType
 * @param {ActionParam.PrimitiveType<"timestamp">} batchDate
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"integer">} quantityRecorded
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verifiedFlag]
 */
export interface logHusbandryBatch extends ActionDefinition<logHusbandryBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHusbandryBatch';
    description: 'Records a new husbandry activity batch (feeding, breeding, or health-check) against a facility.';
    displayName: 'Log Husbandry Batch';
    modifiedEntities: {
      HusbandryBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logHusbandryBatch.ParamsDefinition;
    rid: 'ri.action.log-husbandry-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-husbandry-batch';

    signatures: logHusbandryBatch.Signatures;
  };
  apiName: 'logHusbandryBatch';
  type: 'action';
  unsanitizedApiName: 'log-husbandry-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHusbandryBatch: logHusbandryBatch = {
  apiName: 'logHusbandryBatch',
  type: 'action',
  unsanitizedApiName: 'log-husbandry-batch',
  osdkMetadata: $osdkMetadata,
};
