

//unit test
//tests a getStockStatus function in isolation

import { test, expect } from "vitest";
import { getStockStatus } from "./helpers.js";

test("correctly classifies stock availability", () => {
    // Arrange
    const normalQuantity = 5;
    const edgeQuantity = 0;

    // Act
    const normalResult = getStockStatus(normalQuantity);
    const edgeResult = getStockStatus(edgeQuantity);

    // Assert
    expect(normalResult).toBe("In stock");
    expect(edgeResult).toBe("Out of stock");
});