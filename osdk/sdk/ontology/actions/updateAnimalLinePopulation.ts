import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateAnimalLinePopulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breedingCycleDays: {
      displayName: 'BreedingCycleDays';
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
    lastUpdate: {
      displayName: 'LastUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lineName: {
      displayName: 'LineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    populationCount: {
      displayName: 'PopulationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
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
   * Updates the population count and last-update timestamp for a specific animal line.
   */
  export interface Params {
    readonly breedingCycleDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineId: ActionParam.PrimitiveType<'string'>;

    readonly lineName: ActionParam.PrimitiveType<'string'>;

    readonly populationCount: ActionParam.PrimitiveType<'integer'>;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the population count and last-update timestamp for a specific animal line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAnimalLinePopulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAnimalLinePopulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the population count and last-update timestamp for a specific animal line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [breedingCycleDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdate]
 * @param {ActionParam.PrimitiveType<"string">} lineId
 * @param {ActionParam.PrimitiveType<"string">} lineName
 * @param {ActionParam.PrimitiveType<"integer">} populationCount
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateAnimalLinePopulation extends ActionDefinition<updateAnimalLinePopulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAnimalLinePopulation';
    description: 'Updates the population count and last-update timestamp for a specific animal line.';
    displayName: 'Update Animal Line Population';
    modifiedEntities: {
      AnimalLine: {
        created: true;
        modified: false;
      };
    };
    parameters: updateAnimalLinePopulation.ParamsDefinition;
    rid: 'ri.action.update-animal-line-population';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-animal-line-population';

    signatures: updateAnimalLinePopulation.Signatures;
  };
  apiName: 'updateAnimalLinePopulation';
  type: 'action';
  unsanitizedApiName: 'update-animal-line-population';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAnimalLinePopulation: updateAnimalLinePopulation = {
  apiName: 'updateAnimalLinePopulation',
  type: 'action',
  unsanitizedApiName: 'update-animal-line-population',
  osdkMetadata: $osdkMetadata,
};
