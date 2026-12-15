import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCostThreshold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alertLevel: {
      displayName: 'AlertLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    limitValue: {
      displayName: 'LimitValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thresholdId: {
      displayName: 'ThresholdId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdName: {
      displayName: 'ThresholdName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Enables a cost threshold for enforcement, triggering governor evaluation against operational data.
   */
  export interface Params {
    readonly alertLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly limitValue: ActionParam.PrimitiveType<'double'>;

    readonly lineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly thresholdId: ActionParam.PrimitiveType<'string'>;

    readonly thresholdName: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables a cost threshold for enforcement, triggering governor evaluation against operational data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCostThreshold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCostThreshold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables a cost threshold for enforcement, triggering governor evaluation against operational data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [alertLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} limitValue
 * @param {ActionParam.PrimitiveType<"string">} [lineId]
 * @param {ActionParam.PrimitiveType<"string">} thresholdId
 * @param {ActionParam.PrimitiveType<"string">} thresholdName
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCostThreshold extends ActionDefinition<activateCostThreshold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCostThreshold';
    description: 'Enables a cost threshold for enforcement, triggering governor evaluation against operational data.';
    displayName: 'Activate Cost Threshold';
    modifiedEntities: {
      CostThreshold: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCostThreshold.ParamsDefinition;
    rid: 'ri.action.activate-cost-threshold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-cost-threshold';

    signatures: activateCostThreshold.Signatures;
  };
  apiName: 'activateCostThreshold';
  type: 'action';
  unsanitizedApiName: 'activate-cost-threshold';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCostThreshold: activateCostThreshold = {
  apiName: 'activateCostThreshold',
  type: 'action',
  unsanitizedApiName: 'activate-cost-threshold',
  osdkMetadata: $osdkMetadata,
};
