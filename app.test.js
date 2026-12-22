
//integration test
//tests multiple components working together


import { test, expect } from "vitest";
import request from "supertest";
import app from "./app.js";

test("returns an item or a 404 error", async () => {
    // Arrange
    const validId = 1;
    const invalidId = 999;

    // Act
    const validResponse = await request(app)
        .get(`/api/items/${validId}`);

    const invalidResponse = await request(app)
        .get(`/api/items/${invalidId}`);

    // Assert
    expect(validResponse.status).toBe(200);
    expect(validResponse.body).toEqual({
        id: 1,
        name: "Keyboard",
        quantity: 5,
        status: "In stock"
    });

    // toBe: individual checkfor 404 error
    expect(invalidResponse.status).toBe(404);
    // toEqual: check contents of object
    expect(invalidResponse.body).toEqual({
        error: "Item not found"
    });
});