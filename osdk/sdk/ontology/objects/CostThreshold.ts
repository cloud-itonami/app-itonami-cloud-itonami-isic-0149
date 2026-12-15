import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AnimalLine } from './AnimalLine.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CostThreshold {
  export type PropertyKeys =
    | 'alertLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'limitValue'
    | 'lineId'
    | 'thresholdId'
    | 'thresholdName'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly animalLine: $SingleLinkAccessor<AnimalLine>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlertLevel'
     */
    readonly alertLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LimitValue'
     */
    readonly limitValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineId'
     */
    readonly lineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdId'
     */
    readonly thresholdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThresholdName'
     */
    readonly thresholdName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CostThreshold, CostThreshold.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CostThreshold.Props = keyof CostThreshold.Props,
  > = $Osdk.Instance<CostThreshold, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CostThreshold.Props = keyof CostThreshold.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CostThreshold extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CostThreshold';
  primaryKeyApiName: 'thresholdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CostThreshold.ObjectSet;
    props: CostThreshold.Props;
    linksType: CostThreshold.Links;
    strictProps: CostThreshold.StrictProps;
    requiredProps: 'thresholdId';
    apiName: 'CostThreshold';
    description: 'A defined cost or resource threshold used by the governor to evaluate operational feasibility and trigger alerts.';
    displayName: 'Cost Threshold';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      animalLine: $ObjectMetadata.Link<AnimalLine, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'thresholdId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlertLevel'
       */
      alertLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LimitValue'
       */
      limitValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineId'
       */
      lineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdId'
       */
      thresholdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdName'
       */
      thresholdName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CostThreshold';
    status: 'ACTIVE';
    titleProperty: 'thresholdId';
    type: 'object';
    visibility: undefined;
  };
}

export const CostThreshold = {
  type: 'object',
  apiName: 'CostThreshold',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'thresholdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CostThreshold',
  },
} satisfies CostThreshold & { internalDoNotUseMetadata: { rid: string } } as CostThreshold;
