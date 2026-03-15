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
    console.log("Received action:", action, "with payload:", payload);

    if (action === "generateSkillTree") {
        const { domain, subDomain, level, time } = payload;
        console.log("Generating tree for:", { domain, subDomain, level, time });
        
        const prompt = `
          Tu es un expert pédagogique de renommée mondiale spécialisé dans le domaine : "${domain}"${subDomain ? ` (Spécialité : ${subDomain})` : ""}.
          L'utilisateur a un niveau actuel : "${level}" et peut y consacrer : "${time}".
          
          Génère un parcours d'apprentissage ("Skill Tree") ultra-réaliste et structuré.
          Chaque compétence (Skill) doit être une étape logique vers la maîtrise totale du domaine.
          
          STRUCTURE REQUISE :
          - Chaque Skill a un "title" et une "description".
          - Chaque Skill contient au moins 2 "lessons".
          - Chaque Lesson a un "title", un "content" (résumé court), un tableau "sections" et un tableau "exercises".
          
          SECTIONS DE LEÇON (CRITIQUE) :
          Chaque lesson DOIT contenir un tableau "sections" de 3 à 5 sections. Chaque section a :
          - "id" : un slug unique (ex: "intro-variables", "boucles-for")
          - "title" : titre de la section
          - "content" : contenu DÉTAILLÉ en Markdown riche (minimum 200 mots par section)
          
          Le contenu Markdown de chaque section DOIT inclure :
          - Des titres ## et ### pour structurer
          - Des **mots en gras** et *en italique* pour l'emphase
          - Des blocs de code \`\`\`language avec des exemples réels et commentés
          - Des listes à puces ou numérotées
          - Des > blockquotes pour les conseils/astuces pédagogiques
          
          IMPORTANT (FORMATAGE JSON) :
          - Retourne UNIQUEMENT le JSON. Pas de texte avant ou après.
          - Échappe correctement les caractères spéciaux, les guillemets et les retours à la ligne (\\n) à l'intérieur des chaînes de caractères pour que le JSON soit valide.
          - N'utilise PAS de blocs de code markdown (ex: \`\`\`json) dans ta réponse.
          
          RETOURNE UNIQUEMENT CET OBJET JSON :
          {
            "goal": "Objectif final personnalisé en français",
            "skills": [
              {
                "id": "skill-1",
                "title": "...",
                "description": "...",
                "status": "locked",
                "dependencies": [],
                "lessons": [
                  {
                    "id": "l-1",
                    "title": "...",
                    "content": "Résumé court de la leçon",
                    "sections": [
                      {
                        "id": "section-slug",
                        "title": "Titre de la Section",
                        "content": "## Titre\\n\\nContenu Markdown riche..."
                      }
                    ],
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
            console.log("Calling Gemini API with model: gemini-3-flash-preview");
            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                config: {
                    responseMimeType: "application/json",
                }
            });

            const text = response.text || "{}";
            console.log("Raw Gemini response text length:", text.length);

            // Robust cleaning
            let cleanedText = text.trim();
            
            // Remove potential markdown wrappers
            if (cleanedText.startsWith("```")) {
                cleanedText = cleanedText.replace(/^```[a-z]*\n/i, "").replace(/\n```$/g, "");
            }

            // Fallback: search for the first '{' and last '}' if parsing fails
            try {
                const data = JSON.parse(cleanedText);
                return NextResponse.json(data);
            } catch (parseError) {
                console.warn("Standard JSON parse failed, attempting extraction...");
                const firstBrace = cleanedText.indexOf("{");
                const lastBrace = cleanedText.lastIndexOf("}");
                if (firstBrace !== -1 && lastBrace !== -1) {
                    const extracted = cleanedText.substring(firstBrace, lastBrace + 1);
                    const data = JSON.parse(extracted);
                    return NextResponse.json(data);
                }
                throw parseError;
            }
        } catch (genError) {
            console.error("GenAI Error:", genError);
            return NextResponse.json({ error: "Erreur lors de la génération. Veuillez réessayer." }, { status: 500 });
        }
    }

    return NextResponse.json({ error: "Action non prise en charge." }, { status: 400 });

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Impossible de générer le contenu." }, { status: 500 });
  }
}