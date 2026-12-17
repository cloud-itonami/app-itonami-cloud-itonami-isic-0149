import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFarmFacility = defineObject({
  apiName: "FarmFacility",
  displayName: "Farm Facility",
  pluralDisplayName: "Farm Facilitys",
  description: "A registered physical holding or apiary managed under the other-livestock operations coordinator, covering any ISIC 0149 n.e.c. animal-raising site.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    isicLine: str(),
    regionCode: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHusbandryBatch = defineObject({
  apiName: "HusbandryBatch",
  displayName: "Husbandry Batch",
  pluralDisplayName: "Husbandry Batchs",
  description: "A logged batch of husbandry activity (feeding, breeding, health-check) tied to a specific facility and time window.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    activityType: str(),
    batchDate: ts(),
    quantityRecorded: int(),
    notes: str(),
    verifiedFlag: bool(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationSchedule = defineObject({
  apiName: "OperationSchedule",
  displayName: "Operation Schedule",
  pluralDisplayName: "Operation Schedules",
  description: "A scheduled operational task such as honey extraction, pelt harvest, or breeding cycle for a facility.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    taskName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedYield: dbl(),
    priorityLevel: int(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit-ledger entry produced by the farm operations governor, recording decisions, approvals, or policy checks.",
  primaryKeyPropertyApiName: "governanceId",
  titlePropertyApiName: "governanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceId: str(),
    decisionType: str(),
    policyRule: str(),
    decisionTimestamp: ts(),
    complianceScore: dbl(),
    escalationRequired: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalLine = defineObject({
  apiName: "AnimalLine",
  displayName: "Animal Line",
  pluralDisplayName: "Animal Lines",
  description: "A specific animal-raising line within the ISIC 0149 n.e.c. category (e.g. apiculture, rabbitry, sericulture, game-farming).",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    speciesCode: str(),
    populationCount: int(),
    lastUpdate: ts(),
    breedingCycleDays: int(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCostThreshold = defineObject({
  apiName: "CostThreshold",
  displayName: "Cost Threshold",
  pluralDisplayName: "Cost Thresholds",
  description: "A defined cost or resource threshold used by the governor to evaluate operational feasibility and trigger alerts.",
  primaryKeyPropertyApiName: "thresholdId",
  titlePropertyApiName: "thresholdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    thresholdId: str(),
    thresholdName: str(),
    limitValue: dbl(),
    unitOfMeasure: str(),
    alertLevel: int(),
    isActive: bool(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityHasHusbandryBatch = defineLink({
  apiName: "facilityHasHusbandryBatch",
  one: {
    object: objFarmFacility,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHusbandryBatch,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkFacilityHasSchedule = defineLink({
  apiName: "facilityHasSchedule",
  one: {
    object: objFarmFacility,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationSchedule,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkScheduleGovernedByRecord = defineLink({
  apiName: "scheduleGovernedByRecord",
  one: {
    object: objOperationSchedule,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkFacilitySupportsAnimalLine = defineLink({
  apiName: "facilitySupportsAnimalLine",
  one: {
    object: objFarmFacility,
    metadata: {
      apiName: "animalLines",
      displayName: "animalLines",
      pluralDisplayName: "animalLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimalLine,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkAnimalLineMonitoredByThreshold = defineLink({
  apiName: "animalLineMonitoredByThreshold",
  one: {
    object: objAnimalLine,
    metadata: {
      apiName: "thresholds",
      displayName: "thresholds",
      pluralDisplayName: "thresholds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCostThreshold,
    metadata: {
      apiName: "animalLine",
      displayName: "animalLine",
      pluralDisplayName: "animalLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const actionRegisterFarmFacility = defineCreateObjectAction({
  objectType: objFarmFacility,
  apiName: "register-farm-facility",
  displayName: "Register Farm Facility",
  description: "Creates a new farm facility record with ISIC 0149 classification and activates it for operations tracking.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityName: reqStr(),
    isicLine: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHusbandryBatch = defineCreateObjectAction({
  objectType: objHusbandryBatch,
  apiName: "log-husbandry-batch",
  displayName: "Log Husbandry Batch",
  description: "Records a new husbandry activity batch (feeding, breeding, or health-check) against a facility.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    activityType: reqStr(),
    batchDate: reqTs(),
    quantityRecorded: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Marks a governance record as approved, confirming the policy check passed and allowing the associated operation to proceed.",
  status: "active",
  parameterConfiguration: {
    governanceId: reqStr(),
    decisionType: reqStr(),
    policyRule: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAnimalLinePopulation = defineCreateObjectAction({
  objectType: objAnimalLine,
  apiName: "update-animal-line-population",
  displayName: "Update Animal Line Population",
  description: "Updates the population count and last-update timestamp for a specific animal line.",
  status: "active",
  parameterConfiguration: {
    lineId: reqStr(),
    lineName: reqStr(),
    speciesCode: reqStr(),
    populationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCostThreshold = defineCreateObjectAction({
  objectType: objCostThreshold,
  apiName: "activate-cost-threshold",
  displayName: "Activate Cost Threshold",
  description: "Enables a cost threshold for enforcement, triggering governor evaluation against operational data.",
  status: "active",
  parameterConfiguration: {
    thresholdId: reqStr(),
    thresholdName: reqStr(),
    limitValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
