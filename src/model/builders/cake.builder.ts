import { IMapper } from "../../mappers/IMapper";
import logger from "../../util/logger";
import { Cake, IdentifiableCake } from "../Cake.model";

export class CakeBuilder {
    private type!: string;
    private flavor!: string;
    private filling!: string;
    private size!: number;
    private layers!: number;
    private frostingType!: string;
    private frostingFlavor!: string;
    private decorationType!: string;
    private decorationColor!: string;
    private customMessage!: string;
    private shape!: string;
    private allergies!: string;
    private specialIngredients!: string;
    private packagingType!: string;

    setType(type: string): this {
        this.type = type;
        return this;
    }

    setFlavor(flavor: string): this {
        this.flavor = flavor;
        return this;
    }

    setFilling(filling: string): this {
        this.filling = filling;
        return this;
    }

    setSize(size: number): this {
        this.size = size;
        return this;
    }

    setLayers(layers: number): this {
        this.layers = layers;
        return this;
    }

    setFrostingType(frostingType: string): this {
        this.frostingType = frostingType;
        return this;
    }

    setFrostingFlavor(frostingFlavor: string): this {
        this.frostingFlavor = frostingFlavor;
        return this;
    }

    setDecorationType(decorationType: string): this {
        this.decorationType = decorationType;
        return this;
    }

    setDecorationColor(decorationColor: string): this {
        this.decorationColor = decorationColor;
        return this;
    }

    setCustomMessage(customMessage: string): this {
        this.customMessage = customMessage;
        return this;
    }

    setShape(shape: string): this {
        this.shape = shape;
        return this;
    }

    setAllergies(allergies: string): this {
        this.allergies = allergies;
        return this;
    }

    setSpecialIngredients(specialIngredients: string): this {
        this.specialIngredients = specialIngredients;
        return this;
    }

    setPackagingType(packagingType: string): this {
        this.packagingType = packagingType;
        return this;
    }
    static newBuilder():CakeBuilder{
        return new CakeBuilder;
    }

    build(): Cake {
        return new Cake(
            this.type,
            this.flavor,
            this.filling,
            this.size,
            this.layers,
            this.frostingType,
            this.frostingFlavor,
            this.decorationType,
            this.decorationColor,
            this.customMessage,
            this.shape,
            this.allergies,
            this.specialIngredients,
            this.packagingType
        );
    }
}
export class IdentifiableCakeBuilder {
    private id!:string;
    private cake!:Cake;

setId(id: string):IdentifiableCakeBuilder{
    this.id=id;
    return this;
}
setCake(cake:Cake):IdentifiableCakeBuilder{
    this.cake=cake;
    return this;

}
static newBuilder():IdentifiableCakeBuilder{
    return new IdentifiableCakeBuilder;
}
build():IdentifiableCake{
    if(!this.id||!this.cake){
        logger.error("Missing required properties ,could not build an identifiable cake");
        throw new Error("Missing reuired properties");
    }
    return new IdentifiableCake(
        this.id,
        this.cake.getType(),
        this.cake.getFlavor(),
        this.cake.getFilling(),
        this.cake.getSize(),
        this.cake.getLayers(),
        this.cake.getFrostingType(),
        this.cake.getFrostingFlavor(),
        this.cake.getDecorationType(),
        this.cake.getDecorationColor(),
        this.cake.getCustomMessage(),
        this.cake.getShape(),
        this.cake.getAllergies(),
        this.cake.getSpecialIngredients(),
        this.cake.getPackagingType()
    );
}
} export interface SQLiteCake {
  id: string;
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


export class SQLiteCakeMapper implements IMapper<SQLiteCake, IdentifiableCake> {
    map(data: SQLiteCake): IdentifiableCake {
        return IdentifiableCakeBuilder.newBuilder().setCake(CakeBuilder.newBuilder()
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
            .build())
            .setId(data.id)
            .build();
    }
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
}
