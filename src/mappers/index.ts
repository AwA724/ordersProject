
import { ItemCategory } from "../model/item.model";

import { JsonCakeMapper } from "./Cake.mapper";
import { JasonRequestOrderMapper } from "./Order.mapper";

export class JsonRequestFactory{
    public static create(type:ItemCategory):JasonRequestOrderMapper{
        switch(type){
            case ItemCategory.Cake:
                return new JasonRequestOrderMapper(new JsonCakeMapper());

        }
    }
}