import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    if (!ai) {
      return NextResponse.json({ error: "La clé API Gemini n'est pas configurée dans les variables d'environnement." }, { status: 500 });
    }
    
    const body = await req.json();
    const { action, payload } = body;

    if (action === "generateSkillTree") {
        const { domain, subDomain, level, time } = payload;
        console.log("Generating tree for:", { domain, subDomain, level, time });
        
        const prompt = `
          Tu es un expert pédagogique de renommée mondiale spécialisé dans le domaine : "${domain}"${subDomain ? ` (Spécialité : ${subDomain})` : ""}.
          L'utilisateur a un niveau actuel : "${level}" et peut y consacrer : "${time}".
          
          Génère un parcours d'apprentissage ("Skill Tree") ultra-réaliste et structuré.
          Chaque compétence (Skill) doit être une étape logique vers la maîtrise totale du domaine specifically : "${domain}"${subDomain ? ` et plus particulièrement sur ${subDomain}` : ""}.
          
          STRUCTURE REQUISE (Respecte strictement le type TypeScript Skill) :
          - Chaque Skill doit avoir un "title" et une "description".
          - Chaque Skill doit contenir au moins 1 "lessons".
          - Chaque Lesson doit avoir un "title", un "content" (Markdown riche en français) et un tableau "exercises".
          - Chaque Exercise doit avoir un "type" ('quiz' ou 'practical'), un "prompt" et un "expectedAnswer".
          
          CONTRAINTE PÉDAGOGIQUE :
          - Crée entre 4 et 6 compétences majeures.
          - Pour chaque compétence, génère des leçons concrètes avec du contenu utile (pas de placeholders).
          - Les quiz doivent être stimulants et les exercices pratiques doivent être actionnables.
          
          Retourne UNIQUEMENT un objet JSON valide avec cette structure :
          {
            "goal": "Objectif final personnalisé",
            "skills": [
              {
                "id": "uuid-1",
                "title": "...",
                "description": "...",
                "status": "locked",
                "dependencies": [],
                "lessons": [
                  {
                    "id": "l-1",
                    "title": "...",
                    "content": "Contenu pédagogique détaillé en Markdown...",
                    "exercises": [
                      { "id": "e-1", "type": "quiz", "prompt": "...", "expectedAnswer": "..." }
                    ]
                  }
                ]
              }
            ]
          }
        `;
 
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                }
            });

            const text = response.text || "{}";
            // Clean up potentially wrapped markdown JSON block
            const cleanedText = text.replace(/```json\n?|\n?```/g, "").trim();
            const data = JSON.parse(cleanedText);
            
            return NextResponse.json(data);
        } catch (genError) {
            console.error("GenAI Error:", genError);
            return NextResponse.json({ error: "Erreur lors de l'appel au modèle d'IA." }, { status: 500 });
        }
    }

    return NextResponse.json({ error: "Action non prise en charge." }, { status: 400 });

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Impossible de générer le contenu." }, { status: 500 });
  }
}