import { describe, expect, test } from "@jest/globals";
import { IdentifiableOrderItemBuilder } from "../src/model/builders/Order.builder";

describe("IdentifiableOrderItemBuilder", () => {
    test("throws when the item and order are missing", () => {
        const builder = IdentifiableOrderItemBuilder.newBuilder();

        expect(() => builder.build()).toThrow();
    });
});