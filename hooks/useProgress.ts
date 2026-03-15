"use client";

import { useState, useCallback } from "react";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { useSkillTree } from "@/hooks/useSkillTree";

export function useProgress() {
    const { user } = useAuth();
    const { skillTree, loading: treeLoading } = useSkillTree();
    const [updating, setUpdating] = useState(false);


    const completeLesson = useCallback(async (lessonId: string) => {
        if (!user || !skillTree?.id || updating) return;
        setUpdating(true);

        try {
            const treeRef = doc(db, "skillTrees", skillTree.id);
            const treeSnap = await getDoc(treeRef);
            if (!treeSnap.exists()) return;

            const data = treeSnap.data();
            const skills = [...(data.skills || [])];

            // Flatten to find the lesson and its position
            let foundSkillIdx = -1;
            let foundLessonIdx = -1;

            for (let sIdx = 0; sIdx < skills.length; sIdx++) {
                const lessons = skills[sIdx].lessons || [];
                for (let lIdx = 0; lIdx < lessons.length; lIdx++) {
                    if (lessons[lIdx].id === lessonId) {
                        foundSkillIdx = sIdx;
                        foundLessonIdx = lIdx;
                        break;
                    }
                }
                if (foundSkillIdx >= 0) break;
            }

            if (foundSkillIdx < 0) return;

            // Mark the lesson as completed
            skills[foundSkillIdx].lessons[foundLessonIdx].isCompleted = true;

            // Check if all lessons in the current skill are now completed
            const allLessonsCompleted = skills[foundSkillIdx].lessons.every(
                (l: any) => l.isCompleted
            );

            if (allLessonsCompleted) {
                // Mark the current skill as completed
                skills[foundSkillIdx].status = "completed";

                // Unlock the next skill if there is one
                if (foundSkillIdx + 1 < skills.length) {
                    skills[foundSkillIdx + 1].status = "unlocked";
                }
            }

            // Save back to Firestore
            await updateDoc(treeRef, { skills });

        } catch (err) {
            console.error("Error completing lesson:", err);
        } finally {
            setUpdating(false);
        }
    }, [user, skillTree, updating]);

    /**
     * Get the next lesson ID after the given one, or null if it's the last.
     */
    const getNextLessonId = useCallback((currentLessonId: string): string | null => {
        if (!skillTree) return null;

        const allLessons = skillTree.skills.flatMap(s => s.lessons || []);
        const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
        
        if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
            return allLessons[currentIndex + 1].id;
        }
        return null;
    }, [skillTree]);

    /**
     * Check if a specific lesson is completed.
     */
    const isLessonCompleted = useCallback((lessonId: string): boolean => {
        if (!skillTree) return false;
        const lesson = skillTree.skills
            .flatMap(s => s.lessons || [])
            .find(l => l.id === lessonId);
        return lesson?.isCompleted || false;
    }, [skillTree]);

    /**
     * Get overall progress percentage.
     */
    const getProgressPercentage = useCallback((): number => {
        if (!skillTree) return 0;
        const allLessons = skillTree.skills.flatMap(s => s.lessons || []);
        if (allLessons.length === 0) return 0;
        const completed = allLessons.filter(l => l.isCompleted).length;
        return Math.round((completed / allLessons.length) * 100);
    }, [skillTree]);

    return {
        completeLesson,
        getNextLessonId,
        isLessonCompleted,
        getProgressPercentage,
        updating,
        treeLoading,
    };
}
