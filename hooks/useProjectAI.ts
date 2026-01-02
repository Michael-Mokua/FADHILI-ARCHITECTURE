"use client";

import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import { projects, Project } from "@/data/projects";

export function useProjectAI() {
    const [preferences, setPreferences] = useState<Record<string, number>>({
        Villas: 0,
        Interiors: 0,
        Completed: 0,
    });

    const recordInteraction = (category: Project["category"]) => {
        setPreferences((prev) => ({
            ...prev,
            [category]: prev[category] + 1,
        }));
    };

    const getRecommendations = (): Project[] => {
        // Simple heuristic-based recommendation if tensor model isn't trained
        // In a real scenario, we'd use tf.js to predict preference scores
        const sortedCategories = Object.entries(preferences).sort((a, b) => b[1] - a[1]);
        const topCategory = sortedCategories[0][0];

        return projects
            .filter((p) => p.category === topCategory)
            .slice(0, 3);
    };

    return { recordInteraction, getRecommendations };
}
