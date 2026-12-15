import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFarmFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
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
      nullable: false;
      type: 'string';
    };
    facilityName: {
      displayName: 'FacilityName';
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
    isicLine: {
      displayName: 'IsicLine';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Creates a new farm facility record with ISIC 0149 classification and activates it for operations tracking.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicLine: ActionParam.PrimitiveType<'string'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new farm facility record with ISIC 0149 classification and activates it for operations tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFarmFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFarmFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new farm facility record with ISIC 0149 classification and activates it for operations tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityId
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicLine
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFarmFacility extends ActionDefinition<registerFarmFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFarmFacility';
    description: 'Creates a new farm facility record with ISIC 0149 classification and activates it for operations tracking.';
    displayName: 'Register Farm Facility';
    modifiedEntities: {
      FarmFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFarmFacility.ParamsDefinition;
    rid: 'ri.action.register-farm-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-farm-facility';

    signatures: registerFarmFacility.Signatures;
  };
  apiName: 'registerFarmFacility';
  type: 'action';
  unsanitizedApiName: 'register-farm-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFarmFacility: registerFarmFacility = {
  apiName: 'registerFarmFacility',
  type: 'action',
  unsanitizedApiName: 'register-farm-facility',
  osdkMetadata: $osdkMetadata,
};
