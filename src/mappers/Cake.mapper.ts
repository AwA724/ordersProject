import { Cake, IdentifiableCake } from "../model/Cake.model";
import { CakeBuilder, IdentifiableCakeBuilder } from "../model/builders/cake.builder";
import { IMapper } from "./IMapper";

export class CSVCakeMapper implements IMapper<string[], Cake> {
    map(data: string[]): Cake {
        const [
            type,
            flavor,
            filling,
            size,
            layers,
            frostingType,
            frostingFlavor,
            decorationType,
            decorationColor,
            customMessage,
            shape,
            allergies,
            specialIngredients,
            packagingType
        ] = data;

        return new CakeBuilder()
            .setType(type)
            .setFlavor(flavor)
            .setFilling(filling)
            .setSize(Number(size))
            .setLayers(Number(layers))
            .setFrostingType(frostingType)
            .setFrostingFlavor(frostingFlavor)
            .setDecorationType(decorationType)
            .setDecorationColor(decorationColor)
            .setCustomMessage(customMessage)
            .setShape(shape)
            .setAllergies(allergies)
            .setSpecialIngredients(specialIngredients)
            .setPackagingType(packagingType)
            .build();
    }
    reverseMap(data: Cake): string[] {
        return [
            data.getType(),
            data.getFlavor(),
            data.getFilling(),
            String(data.getSize()),
            String(data.getLayers()),
            data.getFrostingType(),
            data.getFrostingFlavor(),
            data.getDecorationType(),
            data.getDecorationColor(),
            data.getCustomMessage(),
            data.getShape(),
            data.getAllergies(),
            data.getSpecialIngredients(),
            data.getPackagingType()
        ];
    }
}
export interface SQLiteCake {


    id:string; 
  type: string;
  flavor: string;
  filling: string;
  size: number;
  layers: number;
  frostingType: string;
  frostingFlavor: string;
  decorationType: string;
  decorationColor: string;
  customMessage: string;
  shape: string;
  allergies: string;
  specialIngredients: string;
  packagingType: string;

}
export class SQLiteCakeMapper implements IMapper<SQLiteCake,IdentifiableCake>{
    reverseMap(data: IdentifiableCake): SQLiteCake {
  return {
    id: data.getId(),
    type: data.getType(),
    flavor: data.getFlavor(),
    filling: data.getFilling(),
    size: data.getSize(),
    layers: data.getLayers(),
    frostingType: data.getFrostingType(),
    frostingFlavor: data.getFrostingFlavor(),
    decorationType: data.getDecorationType(),
    decorationColor: data.getDecorationColor(),
    customMessage: data.getCustomMessage(),
    shape: data.getShape(),
    allergies: data.getAllergies(),
    specialIngredients: data.getSpecialIngredients(),
    packagingType: data.getPackagingType(),
  };
}
    map(data: SQLiteCake): IdentifiableCake {
    
  return IdentifiableCakeBuilder.newBuilder()
    .setCake(
      CakeBuilder.newBuilder()
        .setType(data.type)
        .setFlavor(data.flavor)
        .setFilling(data.filling)
        .setSize(data.size)
        .setLayers(data.layers)
        .setFrostingType(data.frostingType)
        .setFrostingFlavor(data.frostingFlavor)
        .setDecorationType(data.decorationType)
        .setDecorationColor(data.decorationColor)
        .setCustomMessage(data.customMessage)
        .setShape(data.shape)
        .setAllergies(data.allergies)
        .setSpecialIngredients(data.specialIngredients)
        .setPackagingType(data.packagingType)
        .build()
    )
    .setId(data.id)
    .build();
}
    }
    



export class JsonCakeMapper implements IMapper<any, IdentifiableCake> {
    map(data: any): IdentifiableCake {
        const cake = CakeBuilder.newBuilder()
            .setType(data.type)
            .setFlavor(data.flavor)
            .setFilling(data.filling)
            .setSize(data.size)
            .setLayers(data.layers)
            .setFrostingType(data.frostingType)
            .setFrostingFlavor(data.frostingFlavor)
            .setDecorationType(data.decorationType)
            .setDecorationColor(data.decorationColor)
            .setCustomMessage(data.customMessage)
            .setShape(data.shape)
            .setAllergies(data.allergies)
            .setSpecialIngredients(data.specialIngredients)
            .setPackagingType(data.packagingType)
            .build();

        return IdentifiableCakeBuilder.newBuilder()
            .setId(data.id)
            .setCake(cake)
            .build();
    }

    reverseMap(data: IdentifiableCake): any {
        return {
            id: data.getId(),
            type: data.getType(),
            flavor: data.getFlavor(),
            filling: data.getFilling(),
            size: data.getSize(),
            layers: data.getLayers(),
            frostingType: data.getFrostingType(),
            frostingFlavor: data.getFrostingFlavor(),
            decorationType: data.getDecorationType(),
            decorationColor: data.getDecorationColor(),
            customMessage: data.getCustomMessage(),
            shape: data.getShape(),
            allergies: data.getAllergies(),
            specialIngredients: data.getSpecialIngredients(),
            packagingType: data.getPackagingType(),
        };
    }
}

