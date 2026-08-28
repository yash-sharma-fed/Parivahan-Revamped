import { describe, expect, it } from "vitest";
import citizens from "@/data/citizens.json";
import { getStatePack, projectFinishDate, runLicenceChecks, runVehicleChecks, sortBlockersByLeadTime } from "@/lib/rules";
import type { VehicleRuleInput } from "@/lib/rules/schema";

const asOf = new Date("2026-08-28T00:00:00.000Z");

function vehicleFor(id: string): VehicleRuleInput {
  const citizen = citizens.find((item) => item.id === id);
  if (!citizen) throw new Error(`Missing citizen ${id}`);
  return { ...citizen.vehicle, stateCode: citizen.stateCode } as VehicleRuleInput;
}

describe("vehicle rules", () => {
  it("returns no blockers for a clean citizen", () => {
    const report = runVehicleChecks(vehicleFor("citizen-clean"), asOf);
    expect(report.blockers).toHaveLength(0);
    expect(report.projectedFinishDate).toBe("2026-08-28");
    expect(report.rto).toBe("Bengaluru South");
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

describe("licence rules", () => {
  it("calculates the exact wait until a learner licence is 30 days old", () => {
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
