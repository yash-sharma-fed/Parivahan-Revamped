import { describe, expect, it } from "vitest";
import { challansFor, getPersona, vehicleRuleInput, type ResolutionState } from "@/lib/personas";
import { getStatePack, projectFinishDate, runLicenceChecks, runVehicleChecks, sortBlockersByLeadTime } from "@/lib/rules";
import type { VehicleRuleInput } from "@/lib/rules/schema";

const asOf = new Date("2026-08-28T00:00:00.000Z");
const nothingResolved: ResolutionState = { paidChallans: [], contestedChallans: [] };

function vehicleFor(id: string, state: ResolutionState = nothingResolved): VehicleRuleInput {
  return vehicleRuleInput(getPersona(id), state);
}

describe("vehicle rules", () => {
  it("blocks a transfer while camera challans remain open", () => {
    const report = runVehicleChecks(vehicleFor("citizen-clean"), asOf);
    expect(report.blockers.map((item) => item.id)).toEqual(["challans_clear"]);
    expect(report.rto).toBe("Bengaluru South");
  });

  it("clears every check once the open challans are paid", () => {
    const paidChallans = challansFor("KA05ZZ0000").map((challan) => challan.id);
    const report = runVehicleChecks(vehicleFor("citizen-clean", { paidChallans, contestedChallans: [] }), asOf);
    expect(report.blockers).toHaveLength(0);
    expect(report.projectedFinishDate).toBe("2026-08-28");
  });

  it("keeps the vehicle held when a challan is contested rather than paid", () => {
    const contestedChallans = challansFor("KA05ZZ0000").map((challan) => challan.id);
    const report = runVehicleChecks(vehicleFor("citizen-clean", { paidChallans: [], contestedChallans }), asOf);
    expect(report.blockers.map((item) => item.id)).toEqual(["challans_clear"]);
  });

  it("sorts three blockers by longest possible lead time", () => {
    const report = runVehicleChecks(vehicleFor("citizen-three-blockers"), asOf);
    expect(report.blockers.map((item) => item.id)).toEqual([
      "hypothecation_clear",
      "aadhaar_name_match",
      "puc_linked",
    ]);
    expect(report.projectedFinishDate).toBe("2026-09-12");
  });

  it("finds NOC and nationwide challan blockers in an interstate transfer", () => {
    const report = runVehicleChecks(vehicleFor("citizen-interstate-transfer"), asOf);
    expect(report.blockers.map((item) => item.id)).toEqual([
      "noc_required",
      "challans_clear",
      "mobile_matches",
    ]);
  });

  it("requires backlog entry for an undigitised pre-2010 vehicle", () => {
    const report = runVehicleChecks(vehicleFor("citizen-paper-record"), asOf);
    expect(report.coverage).toBe("generic");
    expect(report.blockers.map((item) => item.id)).toContain("digital_record_exists");
    expect(report.coverageNote).toContain("generic central rule pack");
  });
});

describe("license rules", () => {
  it("calculates the exact wait until a learner license is 30 days old", () => {
    const report = runLicenceChecks({
      stateCode: "KA",
      learnerIssuedOn: "2026-08-15",
      recordName: "Kabir Kulkarni",
      identityName: "Kabir Kulkarni",
      drivingSchoolCertificate: false,
    }, asOf);
    expect(report.blockers[0]?.id).toBe("ll_age");
    expect(report.blockers[0]?.leadTime).toEqual({ minDays: 17, maxDays: 17 });
    expect(report.projectedFinishDate).toBe("2026-09-14");
  });
});

describe("lead time utilities", () => {
  it("sorts by maximum lead time instead of severity or fee", () => {
    const checks = runVehicleChecks(vehicleFor("citizen-three-blockers"), asOf).checks.toReversed();
    const sorted = sortBlockersByLeadTime(checks);
    expect(sorted[0]?.leadTime.maxDays).toBe(15);
    expect(sorted.at(-1)?.leadTime.maxDays).toBe(1);
  });

  it("uses the longest parallel blocker for the projected finish", () => {
    const checks = runVehicleChecks(vehicleFor("citizen-three-blockers"), asOf).checks;
    expect(projectFinishDate(checks, asOf)).toEqual({ minDays: 7, maxDays: 15, date: "2026-09-12" });
  });

  it("falls back honestly outside Delhi, Karnataka, and Maharashtra", () => {
    expect(getStatePack("GJ")).toMatchObject({ stateCode: "GJ", coverage: "generic" });
  });
});
