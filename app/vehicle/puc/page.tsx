import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { PucBooking } from "@/components/vehicle/puc-booking";
export const metadata:Metadata={title:"PUC Centre Booking",description:"Find an authorised PUC centre, book a visit, and receive a booking result."};
export default function PucPage(){return <><PageHeader eyebrow="Pollution Under Control" title="Find and Book an Authorised PUC Centre" description="The emission reading needs a physical visit. A successful result normally links to the vehicle record on the same day." tone="green"/><div className="page-wrap section-space"><PucBooking/></div></>}
