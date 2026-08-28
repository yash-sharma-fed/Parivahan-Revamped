import type { Metadata } from "next";
import { AssistPage } from "@/components/assist/assist-page";
export const metadata:Metadata={title:"Assisted Mode",description:"Route transport questions in English, Hindi, or both without guessing legal rules."};
export default async function AssistedModePage({searchParams}:{searchParams:Promise<{q?:string}>}){const {q}=await searchParams;return <AssistPage initialQuery={q??""}/>}
