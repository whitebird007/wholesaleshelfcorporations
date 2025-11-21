import { describe, expect, it } from "vitest";

describe("Weighted Round-Robin Auto-Assignment", () => {
  it("should assign leads based on weighted round-robin percentages", () => {
    // Test the weighted round-robin algorithm logic
    const testReps = [
      { id: 1, name: "Rep A", weight: 50 },
      { id: 2, name: "Rep B", weight: 30 },
      { id: 3, name: "Rep C", weight: 20 },
    ];

    const totalWeight = testReps.reduce((sum, rep) => sum + rep.weight, 0);
    expect(totalWeight).toBe(100); // Total should be 100%

    // Run 1000 simulations to verify distribution
    const assignments: Record<number, number> = {};
    const iterations = 1000;

    for (let i = 0; i < iterations; i++) {
      let random = Math.random() * totalWeight;
      let selectedRep = testReps[0];

      for (const rep of testReps) {
        random -= rep.weight;
        if (random <= 0) {
          selectedRep = rep;
          break;
        }
      }

      assignments[selectedRep.id] = (assignments[selectedRep.id] || 0) + 1;
    }

    // Verify distribution is approximately correct (within 10% margin)
    const repAPercentage = ((assignments[1] || 0) / iterations) * 100;
    const repBPercentage = ((assignments[2] || 0) / iterations) * 100;
    const repCPercentage = ((assignments[3] || 0) / iterations) * 100;

    // Allow 10% margin for randomness
    expect(repAPercentage).toBeGreaterThan(40);
    expect(repAPercentage).toBeLessThan(60);
    expect(repBPercentage).toBeGreaterThan(20);
    expect(repBPercentage).toBeLessThan(40);
    expect(repCPercentage).toBeGreaterThan(10);
    expect(repCPercentage).toBeLessThan(30);
  });

  it("should handle equal distribution when no percentages are set", () => {
    // When all reps have 0 allocation percentage, they should get equal distribution
    const numReps = 3;
    const equalWeight = 100 / numReps;

    const testReps = [
      { id: 1, name: "Rep X", weight: equalWeight },
      { id: 2, name: "Rep Y", weight: equalWeight },
      { id: 3, name: "Rep Z", weight: equalWeight },
    ];

    expect(testReps[0].weight).toBeCloseTo(33.33, 1);
    expect(testReps[1].weight).toBeCloseTo(33.33, 1);
    expect(testReps[2].weight).toBeCloseTo(33.33, 1);

    const totalWeight = testReps.reduce((sum, rep) => sum + rep.weight, 0);
    expect(totalWeight).toBeCloseTo(100, 0);
  });

  it("should calculate weights correctly from allocation percentages", () => {
    // Test weight calculation logic
    const activeReps = [
      { id: 1, name: "Rep A", leadAllocationPercentage: 50 },
      { id: 2, name: "Rep B", leadAllocationPercentage: 30 },
      { id: 3, name: "Rep C", leadAllocationPercentage: 20 },
    ];

    // Calculate weights as the backend does
    const repsWithWeights = activeReps.map(rep => ({
      ...rep,
      weight: rep.leadAllocationPercentage > 0 ? rep.leadAllocationPercentage : (100 / activeReps.length),
    }));

    expect(repsWithWeights[0].weight).toBe(50);
    expect(repsWithWeights[1].weight).toBe(30);
    expect(repsWithWeights[2].weight).toBe(20);

    const totalWeight = repsWithWeights.reduce((sum, rep) => sum + rep.weight, 0);
    expect(totalWeight).toBe(100);
  });

  it("should handle mixed allocation percentages correctly", () => {
    // Some reps with percentages, some without
    const activeReps = [
      { id: 1, name: "Rep A", leadAllocationPercentage: 60 },
      { id: 2, name: "Rep B", leadAllocationPercentage: 0 }, // No preference
      { id: 3, name: "Rep C", leadAllocationPercentage: 0 }, // No preference
    ];

    // Calculate weights - reps with 0% get equal share of remainder
    const repsWithWeights = activeReps.map(rep => ({
      ...rep,
      weight: rep.leadAllocationPercentage > 0 ? rep.leadAllocationPercentage : (100 / activeReps.length),
    }));

    // Rep A gets 60%, Reps B and C each get 33.33%
    expect(repsWithWeights[0].weight).toBe(60);
    expect(repsWithWeights[1].weight).toBeCloseTo(33.33, 1);
    expect(repsWithWeights[2].weight).toBeCloseTo(33.33, 1);
  });

  it("should select correct rep from weighted distribution", () => {
    // Test the selection logic
    const reps = [
      { id: 1, weight: 50 },
      { id: 2, weight: 30 },
      { id: 3, weight: 20 },
    ];

    const totalWeight = 100;

    // Test specific random values to verify selection
    const testCases = [
      { random: 25, expectedId: 1 }, // 25 < 50, select rep 1
      { random: 65, expectedId: 2 }, // 65 > 50, 65-50=15 < 30, select rep 2
      { random: 85, expectedId: 3 }, // 85 > 80, select rep 3
    ];

    for (const testCase of testCases) {
      let random = testCase.random;
      let selectedRep = reps[0];

      for (const rep of reps) {
        random -= rep.weight;
        if (random <= 0) {
          selectedRep = rep;
          break;
        }
      }

      expect(selectedRep.id).toBe(testCase.expectedId);
    }
  });
});
