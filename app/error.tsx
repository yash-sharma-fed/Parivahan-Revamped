"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){useEffect(()=>{},[error]);return <div className="page-wrap py-16"><div role="alert" className="mx-auto max-w-xl rounded-lg border border-red bg-red-10 p-7"><h1 className="text-2xl font-bold text-red">This Service Could Not Load</h1><p className="mt-2 text-ink-2">Retry the screen. Your saved prototype state remains in this browser.</p><Button className="mt-5" onClick={reset}>Retry This Service</Button></div></div>}
