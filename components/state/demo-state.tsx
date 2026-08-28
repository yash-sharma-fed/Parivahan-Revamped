"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_PERSONA_ID, getPersona, type Persona } from "@/lib/personas";

type DemoState = {
  signedIn: boolean;
  personaId: string;
  digilockerDocuments: string[];
  learnerApplication: string | null;
  learnerIssued: boolean;
  testAttempts: number;
  paidChallans: string[];
  contestedChallans: string[];
  transferReceipt: string | null;
};

type DemoContextValue = DemoState & {
  ready: boolean;
  persona: Persona;
  signIn: (documents?: string[]) => void;
  signOut: () => void;
  switchPersona: (personaId: string) => void;
  createLearnerApplication: () => void;
  issueLearnerLicence: () => void;
  recordTestAttempt: () => void;
  payChallan: (id: string) => void;
  contestChallan: (id: string) => void;
  createTransferReceipt: () => void;
  resetDemo: () => void;
};

const ALL_DOCUMENTS = ["Driving licence", "Registration certificates", "PUC certificate"];
const initialState: DemoState = { signedIn:false, personaId:DEFAULT_PERSONA_ID, digilockerDocuments:[], learnerApplication:null, learnerIssued:false, testAttempts:0, paidChallans:[], contestedChallans:[], transferReceipt:null };
const DemoContext=createContext<DemoContextValue|null>(null);

export function DemoStateProvider({children}:{children:React.ReactNode}){
  const [state,setState]=useState<DemoState>(initialState);
  const [ready,setReady]=useState(false);
  useEffect(()=>{const saved=localStorage.getItem("parivahan-demo-state");if(saved){try{setState({...initialState,...JSON.parse(saved)} as DemoState);}catch{localStorage.removeItem("parivahan-demo-state");}}setReady(true);},[]);
  useEffect(()=>{if(ready)localStorage.setItem("parivahan-demo-state",JSON.stringify(state));},[ready,state]);
  const value=useMemo<DemoContextValue>(()=>({...state,ready,
    persona:getPersona(state.personaId),
    signIn:(documents=ALL_DOCUMENTS)=>setState((current)=>({...current,signedIn:true,digilockerDocuments:documents})),
    signOut:()=>setState((current)=>({...initialState,personaId:current.personaId})),
    // Switching persona resets per-vehicle progress so each scenario starts from its own truth.
    switchPersona:(personaId)=>setState((current)=>({...initialState,personaId,signedIn:current.signedIn,digilockerDocuments:current.digilockerDocuments})),
    createLearnerApplication:()=>setState((current)=>({...current,learnerApplication:"LL-KA05-2026-0000"})),
    issueLearnerLicence:()=>setState((current)=>({...current,learnerIssued:true,signedIn:true})),
    recordTestAttempt:()=>setState((current)=>({...current,testAttempts:current.testAttempts+1})),
    payChallan:(id)=>setState((current)=>({...current,paidChallans:Array.from(new Set([...current.paidChallans,id]))})),
    contestChallan:(id)=>setState((current)=>({...current,contestedChallans:Array.from(new Set([...current.contestedChallans,id]))})),
    createTransferReceipt:()=>setState((current)=>({...current,transferReceipt:"HANDOVER-KA05-2026-0000"})),
    resetDemo:()=>setState(initialState),
  }),[state,ready]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemoState(){const value=useContext(DemoContext);if(!value)throw new Error("useDemoState must be used inside DemoStateProvider");return value;}
