"use client";

import { useState, useEffect } from "react";
import { doc, getDocs, collection, query, where, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { SkillTree, Skill } from "@/types";
import { useAuth } from "@/hooks/useAuth";

export function useSkillTree() {
  const { user, userProfile } = useAuth();
  const [skillTree, setSkillTree] = useState<SkillTree | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!user || (!userProfile)) return;

    const fetchSkillTree = async () => {
      try {
        const q = query(collection(db, "skillTrees"), where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          setSkillTree({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() } as SkillTree);
          setLoading(false);
        } else {
          // Force async generation since there is no existing tree
          generateTree();
        }
      } catch (err) {
         console.error("Failed to fetch tree", err);
         setLoading(false);
      }
    };

    fetchSkillTree();
  }, [user, userProfile]);

  const generateTree = async () => {
     if (!user || generating) return;
     setGenerating(true);
     setLoading(true);
     try {
         const res = await fetch("/api/gemini", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({
                 action: "generateSkillTree",
                 payload: userProfile?.preferences || {}
             })
         });
         
         if (!res.ok) {
             const errorData = await res.json().catch(() => ({}));
             console.error("Gemini API Error details:", errorData);
             throw new Error(errorData.error || "Erreur API Gemini");
         }
         const data = await res.json();
         
         const generatedSkills: Skill[] = data.skills?.map((s: any, idx: number) => {
             const skillId = `skill_${Date.now()}_${idx}`;
             return {
                 id: skillId,
                 title: s.title,
                 description: s.description,
                 status: idx === 0 ? "unlocked" : "locked",
                 dependencies: idx > 0 ? [`skill_${Date.now()}_${idx-1}`] : [],
                 lessons: s.lessons?.map((l: any, lIdx: number) => ({
                     id: `lesson_${Date.now()}_${idx}_${lIdx}`,
                     title: l.title,
                     content: l.content,
                     sections: l.sections?.map((sec: any) => ({
                         id: sec.id,
                         title: sec.title,
                         content: sec.content,
                     })) || [],
                     isCompleted: false,
                     exercises: l.exercises || []
                 })) || []
             };
         }) || [];
         
         const newTreeData: Omit<SkillTree, "id"> = {
             userId: user.uid,
             goal: userProfile?.preferences?.domain || "Exploration Libre",
             skills: generatedSkills
         };

         const newDocRef = doc(collection(db, "skillTrees"));
         await setDoc(newDocRef, newTreeData);
         
         setSkillTree({ id: newDocRef.id, ...newTreeData });
     } catch (err) {
         console.error("Error generating tree:", err);
     } finally {
         setGenerating(false);
         setLoading(false);
     }
  };

  return { skillTree, loading, generating, generateTree };
}
