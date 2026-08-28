import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { VehicleLookup } from "@/components/vehicle/vehicle-lookup";
export const metadata:Metadata={title:"Public Vehicle Check",description:"Check vehicle status and run blockers without signing in."};
export default function VehicleLookupPage(){return <><PageHeader eyebrow="Public Vehicle Check" title="Check the Record Before You Act" description="The registration prefix identifies the state and RTO. This public prototype check uses synthetic records only." tone="green"/><div className="page-wrap section-space"><VehicleLookup/></div></>}
